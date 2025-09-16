'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MessageCircle, Send, Bookmark, Music, Play, Pause } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Video } from '@/lib/data';
import { cn } from '@/lib/utils';

export function VideoCard({ video, isActive }: { video: Video; isActive: boolean }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(video.likes);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isActive) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [isActive]);

  useEffect(() => {
    if (isPlaying) {
      videoRef.current?.play();
    } else {
      videoRef.current?.pause();
      videoRef.current?.currentTime > 0 && (videoRef.current.currentTime = 0);
    }
  }, [isPlaying]);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };
  
  const togglePlay = () => {
    if(videoRef.current?.paused) {
        videoRef.current?.play();
        setIsPlaying(true);
    } else {
        videoRef.current?.pause();
        setIsPlaying(false);
    }
    setShowControls(true);
    setTimeout(() => setShowControls(false), 800);
  }

  const formatCount = (count: number) => {
    if (count >= 1000000) {
      return (count / 1000000).toFixed(1) + 'M';
    }
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'K';
    }
    return count.toString();
  };

  return (
    <div className="relative h-full w-full overflow-hidden" onClick={togglePlay}>
      <Image
        src={video.videoThumbnail.imageUrl}
        alt={video.description}
        fill
        className={cn("object-cover transition-opacity duration-300", isPlaying ? 'opacity-0' : 'opacity-100')}
        data-ai-hint={video.videoThumbnail.imageHint}
        priority
      />
      <video
        ref={videoRef}
        src={video.videoUrl}
        loop
        className="h-full w-full object-cover"
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none"></div>

      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, scale: 1.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="bg-black/50 rounded-full p-4">
              {isPlaying ? <Play className="h-10 w-10 text-white" /> : <Pause className="h-10 w-10 text-white" />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Info Overlay */}
      <div className="absolute bottom-4 left-4 right-20 text-white pointer-events-none">
        <Link href="/profile" className="group block pointer-events-auto">
            <h3 className="text-md font-bold group-hover:underline">@{video.user.handle}</h3>
        </Link>
        <p className="mt-1 text-sm">{video.description}</p>
        <div className="mt-2 flex items-center gap-2">
            <Music className="h-4 w-4"/>
            <p className="text-xs">Original Sound - @{video.user.handle}</p>
        </div>
      </div>

      {/* Action Buttons Sidebar */}
      <div className="absolute bottom-4 right-2 flex flex-col items-center gap-4 text-white">
        <Link href="/profile" className="pointer-events-auto">
            <Avatar className="h-12 w-12 border-2 border-white">
            <AvatarImage src={video.user.avatar.imageUrl} alt={video.user.handle} data-ai-hint={video.user.avatar.imageHint} />
            <AvatarFallback>{video.user.handle.charAt(0)}</AvatarFallback>
            </Avatar>
        </Link>

        <div className="flex flex-col items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full h-12 w-12 hover:bg-white/20 pointer-events-auto"
            onClick={(e) => { e.stopPropagation(); handleLike(); }}
            aria-label="Like video"
          >
            <Heart className={cn('h-7 w-7', isLiked ? 'fill-red-500 text-red-500' : 'text-white')} />
          </Button>
          <span className="text-xs font-semibold">{formatCount(likes)}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-white/20 pointer-events-auto" aria-label="Comment on video" onClick={(e) => e.stopPropagation()}>
            <MessageCircle className="h-7 w-7 text-white" />
          </Button>
          <span className="text-xs font-semibold">{formatCount(video.comments)}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-white/20 pointer-events-auto" aria-label="Save video" onClick={(e) => e.stopPropagation()}>
            <Bookmark className="h-7 w-7 text-white" />
          </Button>
           <span className="text-xs font-semibold">Save</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-white/20 pointer-events-auto" aria-label="Share video" onClick={(e) => e.stopPropagation()}>
            <Send className="h-7 w-7 text-white" />
          </Button>
          <span className="text-xs font-semibold">{formatCount(video.shares)}</span>
        </div>
        
        <motion.div 
            className="mt-2 h-12 w-12 rounded-full border-2 border-background/80 bg-card p-2"
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
        >
            <Avatar>
                <AvatarImage src={video.user.avatar.imageUrl} alt={video.user.handle} />
                <AvatarFallback>{video.user.handle.charAt(0)}</AvatarFallback>
            </Avatar>
        </motion.div>
      </div>
    </div>
  );
}
