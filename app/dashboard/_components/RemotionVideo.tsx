import React from 'react'
import { Audio, Img, Sequence, useCurrentFrame, useVideoConfig } from 'remotion'

const RemotionVideo = ({ script, imageList, audioFileUrl, captions }: any) => {
    const { fps } = useVideoConfig();
    const frame = useCurrentFrame();
    const currentTime = (frame / fps) * 1000; // Milliseconds ayaan ka dhignay si ay captions-ka isugu mid noqdaan

    // Hubi haddii sawirku jiro
    const mainImage = imageList && imageList.length > 0 ? imageList[0] : null;

    const getCurrentCaption = () => {
        // Maadaama captions-ku yihiin milliseconds (Badanaa ka yimaada AssemblyAI ama Whisper)
        const currentCaption = captions?.find((word: any) => 
            currentTime >= word.start && currentTime <= word.end
        );
        return currentCaption ? currentCaption.text : "";
    };

    if (!mainImage) {
        return <div style={{ backgroundColor: 'black', height: '100%', width: '100%' }} />;
    }

    return (
        <div style={{ backgroundColor: 'black', height: '100%', width: '100%', position: 'relative', overflow: 'hidden' }}>
            <Sequence from={0}>
                <Img 
                    src={mainImage} 
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />
            </Sequence>

            {audioFileUrl && <Audio src={audioFileUrl} />}

            <div style={{
                position: 'absolute',
                bottom: '80px',
                width: '100%',
                padding: '0 20px',
                textAlign: 'center'
            }}>
                <h2 style={{
                    color: 'white',
                    fontSize: '24px',
                    fontWeight: 'bold',
                    textShadow: '2px 2px 10px rgba(0,0,0,0.8)',
                    fontFamily: 'sans-serif'
                }}>
                    {getCurrentCaption()}
                </h2>
            </div>
        </div>
    )
}

export default RemotionVideo;