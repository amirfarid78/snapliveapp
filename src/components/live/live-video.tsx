'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Mic, MicOff, Video as VideoIcon, VideoOff, Users, ChevronLeft } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Video, User } from '@/lib/data';

export default function LiveVideo({ video, user }: { video: Video, user: User }) {
  const viewerCount = Math.floor(Math.random() * 5000) + 1000; // Mock viewer count

  return (
    <div className="relative aspect-video bg-black">
      <Image
        src={video.videoThumbnail.imageUrl}
        alt={video.description}
        layout="fill"
        objectFit="cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      
      <div className="absolute top-4 left-4 right-4 flex items-start justify-between text-white">
        <div className="flex items-center gap-2 p-2 rounded-lg bg-black/30 backdrop-blur-sm">
          <Link href="/profile" className="flex items-center gap-2">
            <Avatar className="h-10 w-10 border-2 border-primary">
              <AvatarImage src={user.avatar.imageUrl} alt={user.handle} />
              <AvatarFallback>{user.handle.substring(1, 2)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-bold text-sm">{user.handle}</h3>
              <p className="text-xs text-muted-foreground">Live Now</p>
            </div>
          </Link>
          <Button size="sm" className="ml-4 bg-primary/80 h-8">Follow</Button>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-black/30 backdrop-blur-sm text-sm">
            <Users className="h-4 w-4 text-red-500" />
            <span>{viewerCount}</span>
          </div>
          <Link href="/" passHref>
             <Button size="icon" className="rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm">
                <X className="h-5 w-5" />
             </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
