"use client"
import React, { useState } from 'react'
import { 
  PlayCircle, 
  Clock,
  Calendar,
  Eye,
  MoreVertical,
  Trash2,
  ExternalLink
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Player } from '@remotion/player'

interface VideoCardProps {
  video: {
    id: number;
    videoTitle: string;
    topic?: string;
    createdAt: string;
    duration?: number;
    imageUrl?: string;
    description?: string;
    audioUrl?: string;
    videoScript?: any[];
    captions?: any[];
  };
  onRefresh?: () => void;
}

const VideoCard = ({ video, onRefresh }: VideoCardProps) => {
  const [showDialog, setShowDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this video?")) return;
    
    setIsDeleting(true);
    try {
      await fetch(`/api/delete-video?id=${video.id}`, {
        method: 'DELETE'
      });
      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.error("Error deleting video:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const getVideoDuration = () => {
    if (video.duration) {
      return `${video.duration}s`;
    }
    return "15s";
  };

  return (
    <>
      <div className='bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-shadow'>
        {/* Thumbnail */}
        <div className="relative h-48 bg-gradient-to-br from-purple-50 to-pink-50 overflow-hidden">
          {video.imageUrl ? (
            <img 
              src={video.imageUrl} 
              alt={video.videoTitle}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <PlayCircle className="h-12 w-12 text-gray-400" />
            </div>
          )}
          
          {/* Play Button */}
          <button 
            onClick={() => setShowDialog(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors"
          >
            <div className="p-3 bg-white/90 rounded-full backdrop-blur-sm">
              <PlayCircle className="h-8 w-8 text-purple-600" />
            </div>
          </button>
        </div>
        
        {/* Content */}
        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-gray-900 line-clamp-1">
              {video.videoTitle}
            </h3>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setShowDialog(true)}>
                  <Eye className="h-4 w-4 mr-2" />
                  View
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="text-red-600"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>{formatDate(video.createdAt)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{getVideoDuration()}</span>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowDialog(true)}
              className="text-purple-600 hover:text-purple-700"
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Video Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">{video.videoTitle}</DialogTitle>
          </DialogHeader>
          
          <div className="bg-black rounded-lg overflow-hidden">
            <div className="relative">
              {video.imageUrl ? (
                <div className="aspect-video bg-black flex items-center justify-center">
                  <img 
                    src={video.imageUrl} 
                    alt={video.videoTitle}
                    className="w-full h-full object-contain"
                  />
                  {video.audioUrl && (
                    <audio 
                      src={video.audioUrl} 
                      controls 
                      className="absolute bottom-4 left-4 right-4"
                    />
                  )}
                </div>
              ) : (
                <div className="h-[450px] w-[300px] mx-auto flex items-center justify-center">
                  <div className="text-center">
                    <PlayCircle className="h-20 w-20 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-300">Video preview not available</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Created on {formatDate(video.createdAt)}
            </div>
            <Button 
              onClick={() => setShowDialog(false)}
              className="bg-gradient-to-r from-purple-600 to-pink-600"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default VideoCard