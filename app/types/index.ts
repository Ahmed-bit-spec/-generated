// User Detail Types
export interface UserDetail {
  id: number;
  email: string;
  credits: number;
  createdAt?: string;
  updatedAt?: string;
}

// Video Data Types
export interface VideoData {
  id: number;
  videoTitle: string;
  videoScript: any[];
  audioUrl: string;
  imageUrl: string;
  captions: any[];
  createdBy: string;
  createdAt: string;
  duration?: number;
}

// Context Types
export interface UserDetailContextType {
  userDetail: UserDetail | null;
  setUserDetail: React.Dispatch<React.SetStateAction<UserDetail | null>>;
}

export interface VideoDataContextType {
  videoData: VideoData | null;
  setVideoData: React.Dispatch<React.SetStateAction<VideoData | null>>;
}