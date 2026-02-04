"use client"
import React, { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Player } from '@remotion/player';
import RemotionVideo from '../../_components/RemotionVideo';
import { Button } from '@/components/ui/button';
import axios from 'axios';
import Link from 'next/link';

interface DialogProps {
    playVideo: boolean;
    videoId?: number;
}

const PlayDialog = ({ playVideo, videoId }: DialogProps) => {
    const [openDialog, setOpenDialog] = useState(false);
    const [videoData, setVideoData] = useState<any>(null);

    useEffect(() => {
        setOpenDialog(playVideo);
        if (playVideo && videoId) {
            GetVideoData();
        }
    }, [playVideo, videoId]);

    const GetVideoData = async () => {
        try {
            const result = await axios.get('/api/get-video-data?videoId=' + videoId);
            // Hubi inaan helno result.data.result ama result.data
            setVideoData(result.data.result || result.data);
        } catch (error) {
            console.error("Xogta lama soo heli karo:", error);
        }
    }

    return (
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
            <DialogContent className="bg-white flex flex-col items-center max-w-xl">
                <DialogHeader>
                    <DialogTitle className='text-3xl font-bold my-5 text-center'>
                        Your video is ready!
                    </DialogTitle>
                </DialogHeader>

                <div className='flex flex-col items-center gap-5'>
                    {videoData ? (
                                        <Player 
                        component={RemotionVideo} 
                        durationInFrames={videoData?.captions?.length > 0 ? 
                            Math.floor((videoData.captions[videoData.captions.length - 1].end / 1000) * 30) : 300} 
                        compositionWidth={300} 
                        compositionHeight={450} 
                        fps={30} 
                        controls={true} // Tani waxay siinaysaa user-ka badhanka Play-ga
                        autoPlay={false} // Ka dhig false si qofku u gujiyo Play, markaas codku wuu shaqaynayaa
                        inputProps={{
                            script: videoData?.videoScript || videoData?.Script || [],
                            imageList: videoData?.imageList || (videoData?.imageUrl ? [videoData.imageUrl] : []), 
                            audioFileUrl: videoData?.audioFileUrl || videoData?.audioUrl || '',
                            captions: videoData?.captions || []
                        }}
                    />
                    ) : (
                        <div className="h-[450px] w-[300px] bg-slate-200 animate-pulse rounded-xl flex items-center justify-center font-bold">
                            Loading Video Data...
                        </div>
                    )}

                    <div className='flex gap-5 mt-5 w-full justify-center'>
                        <Button variant='ghost' onClick={() => setOpenDialog(false)}>Close</Button>
                        <Link href={'/dashboard'}><Button>Go to Dashboard</Button></Link>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

export default PlayDialog;