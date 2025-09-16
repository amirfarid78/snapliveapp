import { VideoCard } from '@/components/video-card';
import { videos } from '@/lib/data';
import Link from 'next/link';
import { Camera } from 'lucide-react';

export default function FeedPage() {
  return (
    <div className="relative h-screen w-full snap-y snap-mandatory overflow-y-auto">
      <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2 flex items-center gap-4 text-lg font-semibold text-white/80">
        <Link href="/discover" className="flex items-center gap-1.5">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="text-base">Live</span>
        </Link>
        <span className="text-white">Following</span>
        <span className="text-white font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:h-1 after:w-full after:bg-white">For You</span>
      </div>
      <div className="absolute right-4 top-4 z-10">
        <Link href="/discover">
            <Camera className="h-6 w-6 text-white" />
        </Link>
      </div>
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
