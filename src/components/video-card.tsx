'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MessageCircle, Send, Bookmark, Music } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Video } from '@/lib/data';
import { cn } from '@/lib/utils';

export function VideoCard({ video }: { video: Video }) {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(video.likes);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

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
    <div className="relative h-screen snap-start overflow-hidden">
      <Image
        src={video.videoThumbnail.imageUrl}
        alt={video.description}
        fill
        className="object-cover"
        data-ai-hint={video.videoThumbnail.imageHint}
        priority
      />
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Video Info Overlay */}
      <div className="absolute bottom-4 left-4 right-20 text-white">
        <Link href="/profile" className="group block">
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
        <Link href="/profile">
            <Avatar className="h-12 w-12 border-2 border-white">
            <AvatarImage src={video.user.avatar.imageUrl} alt={video.user.handle} data-ai-hint={video.user.avatar.imageHint} />
            <AvatarFallback>{video.user.handle.charAt(0)}</AvatarFallback>
            </Avatar>
        </Link>

        <div className="flex flex-col items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full h-12 w-12 hover:bg-white/20"
            onClick={handleLike}
            aria-label="Like video"
          >
            <Heart className={cn('h-7 w-7', isLiked ? 'fill-red-500 text-red-500' : 'text-white')} />
          </Button>
          <span className="text-xs font-semibold">{formatCount(likes)}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-white/20" aria-label="Comment on video">
            <MessageCircle className="h-7 w-7 text-white" />
          </Button>
          <span className="text-xs font-semibold">{formatCount(video.comments)}</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-white/20" aria-label="Save video">
            <Bookmark className="h-7 w-7 text-white" />
          </Button>
           <span className="text-xs font-semibold">Save</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <Button variant="ghost" size="icon" className="rounded-full h-12 w-12 hover:bg-white/20" aria-label="Share video">
            <Send className="h-7 w-7 text-white" />
          </Button>
          <span className="text-xs font-semibold">{formatCount(video.shares)}</span>
        </div>
        
        <div className="mt-2 h-12 w-12 animate-spin-slow rounded-full border-2 border-background/80 bg-card p-2">
            <Avatar>
                <AvatarImage src={video.user.avatar.imageUrl} alt={video.user.handle} />
                <AvatarFallback>{video.user.handle.charAt(0)}</AvatarFallback>
            </Avatar>
        </div>
      </div>
    </div>
  );
}
