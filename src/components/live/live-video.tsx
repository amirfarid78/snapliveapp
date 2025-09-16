'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Users } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Video, User } from '@/lib/data';
import { useState, useEffect } from 'react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';

export default function LiveVideo({ video, user, isPK = false }: { video: Video, user: User, isPK?: boolean }) {
    const [viewerCount, setViewerCount] = useState(0);

    useEffect(() => {
        setViewerCount(Math.floor(Math.random() * 5000) + 1000);
    }, [])

    const formatCount = (num: number) => {
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

  return (
    <div className={cn("absolute inset-0 bg-black", isPK && 'relative h-full w-full')}>
      <Image
        src={video.videoThumbnail.imageUrl}
        alt={video.description}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-transparent" />

      
      <div className="absolute top-4 left-4 right-4 flex items-start justify-between text-white">
        {!isPK && (
            <div className="flex items-center gap-2 p-1.5 rounded-full bg-black/30 backdrop-blur-sm">
            <Link href="/profile" className="flex items-center gap-2">
                <Avatar className="h-9 w-9 border-2 border-primary">
                <AvatarImage src={user.avatar.imageUrl} alt={user.handle} />
                <AvatarFallback>{user.handle.substring(1, 2)}</AvatarFallback>
                </Avatar>
                <div>
                <h3 className="font-bold text-sm">{user.handle}</h3>
                <p className="text-xs text-white/80">{formatCount(user.followers)} followers</p>
                </div>
            </Link>
            <Button size="sm" className="ml-2 bg-primary h-8 rounded-full">Follow</Button>
            </div>
        )}
        
        <div className={cn("flex items-center gap-2 ml-auto", isPK ? 'absolute top-0 right-0 p-2' : '')}>
           <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
          <div className="flex items-center gap-2 p-2 rounded-full bg-black/30 backdrop-blur-sm text-sm font-semibold">
            <Users className="h-4 w-4 text-white/80" />
            <span>{formatCount(viewerCount)}</span>
          </div>
          {!isPK && (
            <Link href="/" passHref>
                <Button size="icon" className="rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm">
                    <X className="h-5 w-5" />
                </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
