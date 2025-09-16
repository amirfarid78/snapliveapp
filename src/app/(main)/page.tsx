'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useScroll } from 'framer-motion';
import { VideoCard } from '@/components/video-card';
import { videos } from '@/lib/data';
import Link from 'next/link';
import { Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FeedPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: containerRef });

  useEffect(() => {
    return scrollYProgress.onChange(latest => {
      const newIndex = Math.round(latest * (videos.length - 1));
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    });
  }, [scrollYProgress, activeIndex]);


  return (
    <div className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2 flex items-center gap-4 text-lg font-semibold text-white/80">
        <Link href="/live/1" className="flex items-center gap-1.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="text-base">Live</span>
        </Link>
        <span className="text-white/70">Following</span>
        <span className="text-white font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:h-1 after:w-full after:bg-white">For You</span>
      </div>
      <div className="absolute right-4 top-4 z-10">
        <Link href="/discover">
            <Camera className="h-6 w-6 text-white" />
        </Link>
      </div>

      <div ref={containerRef} className="relative h-full snap-y snap-mandatory overflow-y-auto">
        {videos.map((video, index) => (
          <div key={video.id} className="relative h-screen snap-center">
            <VideoCard video={video} isActive={index === activeIndex} />
          </div>
        ))}
      </div>
    </div>
  );
}