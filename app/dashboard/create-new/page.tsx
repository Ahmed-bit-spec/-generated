"use client"
import React, { useState, useEffect, useContext } from 'react'
import SelectTopic from './_components/SelectTopic'
import SelectStyle from './_components/SelectStyle';
import SelectDuration from './_components/SelectDuration';
import { Button } from '@/components/ui/button';
import axios from 'axios'
import CustomLoading from './_components/CustomLoading';
import { VideoDataContext } from '../../_context/VideoDataContext'
import { UserDetailContext } from '@/app/_context/UserDetailContext';
import { useUser } from '@clerk/nextjs';
import PlayDialog from './_components/PlayDialog';
import { toast } from 'sonner';

const CreateNew = () => {
  const [formData, setFormData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false); 
  const [error, setError] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  const [playVideo, setPlayVideo] = useState(false);
  const [videoId, setVideoId] = useState<number | undefined>();

  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const { videoData, setVideoData } = useContext(VideoDataContext)!;
  const { user, isLoaded: isUserLoaded } = useUser();

  useEffect(() => { setIsMounted(true); }, []);

  // --- AUTO SAVE EFFECT ---
  useEffect(() => {
    if (videoData && Object.keys(videoData).length === 5 && !isSaving) {
        // Hubi in xogta muhiimka ah ay wada jirto
        const isReady = !!(videoData.videoTitle && videoData.videoScript && 
                         videoData.audioUrl && videoData.imageUrl && videoData.captions);

        if (isReady) {
            SaveVideoData(videoData);
        }
    }
  }, [videoData]);

  const onHandleInputChange = (fieldName: string, fieldValue: string) => {
    setFormData((prev: any) => ({ ...prev, [fieldName]: fieldValue }));
  }

  const GetVideoScript = async () => {
    if (!userDetail || userDetail?.credits < 10) {
      toast.error("Credits-kaagu kuma filna (Ugu yaraan 10 credits)");
      return;
    }

    if (!formData.topic || !formData.imageStyle || !formData.duration) {
      setError("Fadlan buuxi dhammaan meelaha banaan");
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      // SAX: Waxaan u diraynaa 'topic' si uu ula mid noqdo Backend-ka
      const res = await axios.post('/api/get-video-script', { topic: formData.topic });
      
      if (res.data.success) {
        const scriptResult = res.data.result;
        
        setVideoData((prev: any) => ({
          ...prev,
          videoTitle: scriptResult.videoTitle,
          videoScript: scriptResult.scenes
        }));

        await GenerateAllAssets(scriptResult.scenes[0], scriptResult.videoTitle);
      }
    } catch (err) {
      setError("Script-ka waa la waayay.");
      setIsLoading(false);
    }
  };

  const GenerateAllAssets = async (scene: any, title: string) => {
    try {
      // Image Generation (Logic-gaagu sidii uu ahaa)
      const selectedImg = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1024";
      const imageSaveRes = await axios.post('/api/save-image', { imageUrl: selectedImg });
      const finalImageUrl = imageSaveRes.data.url;

      const audioRes = await axios.post('/api/save-audio', { text: scene.content });
      const finalAudioUrl = audioRes.data.url;

      const captionRes = await axios.post('/api/generate-caption', { audioUrl: finalAudioUrl });
      const finalCaptions = captionRes.data.captions;

      // SAX: Isticmaal callback si aan videoTitle u lumin
      setVideoData((prev: any) => ({
        ...prev,
        videoTitle: title,
        videoScript: [scene],
        audioUrl: finalAudioUrl,
        imageUrl: finalImageUrl,
        captions: finalCaptions
      }));

    } catch (err) {
      setError("Dhibaatada Assets-ka ayaa dhacday.");
      setIsLoading(false);
    }
  };

  const SaveVideoData = async (vData: any) => {
    if (!isUserLoaded || !user?.primaryEmailAddress?.emailAddress) return;
    setIsSaving(true);
    setIsLoading(true);

    try {
        const payload = { ...vData, createdBy: user.primaryEmailAddress.emailAddress };
        const res = await axios.post('/api/save-video', payload);
        
        setUserDetail((prev: any) => ({ ...prev, credits: Math.max(0, prev.credits - 10) }));

        toast.success("Muuqaalka waa la keydiyay!");
        setVideoId(res.data.result[0].id);
        setPlayVideo(true);
    } catch (err) {
        toast.error("Ma suuragalin in xogta la keydiyo.");
    } finally {
        setIsLoading(false);
    }
  };

  if (!isMounted) return null;

  return (
    <div className='md:px-20 py-10'>
      <h1 className='text-4xl font-bold text-center text-primary'>Create AI Short</h1>
      <div className='mt-10 p-10 bg-white rounded-xl shadow-lg border'>
        <SelectTopic onUserSelect={onHandleInputChange}/>
        <SelectStyle onUserSelect={onHandleInputChange}/>
        <SelectDuration onUserSelect={onHandleInputChange}/>
        {error && <p className='text-red-500 text-center mt-5 font-medium'>{error}</p>}
        <Button className='w-full mt-10 text-lg py-6' onClick={GetVideoScript} disabled={isLoading}>
          {isLoading ? 'AI is working...' : 'Generate Short'}
        </Button>
      </div>
      <CustomLoading isLoading={isLoading} />
      <PlayDialog playVideo={playVideo} videoId={videoId} />
    </div>
  )
}

export default CreateNew;