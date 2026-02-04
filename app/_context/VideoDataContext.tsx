"use client"
import React, { createContext, useState, ReactNode } from 'react';
import { VideoData, VideoDataContextType } from '../types';

// Create context with proper type
export const VideoDataContext = createContext<VideoDataContextType>({
  videoData: null,
  setVideoData: () => {},
});

// Create provider component
export const VideoDataProvider = ({ children }: { children: ReactNode }) => {
  const [videoData, setVideoData] = useState<VideoData | null>(null);

  return (
    <VideoDataContext.Provider value={{ videoData, setVideoData }}>
      {children}
    </VideoDataContext.Provider>
  );
};