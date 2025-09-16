import { VideoCard } from '@/components/video-card';
import { videos } from '@/lib/data';

export default function FeedPage() {
  return (
    <div className="relative h-screen w-full snap-y snap-mandatory overflow-y-auto">
      <div className="absolute left-1/2 top-4 z-10 -translate-x-1/2 flex gap-4 text-lg font-semibold text-white/80">
        <span className="text-white">Following</span>
        <span className="text-white font-bold relative after:absolute after:bottom-[-4px] after:left-0 after:h-1 after:w-full after:bg-white">For You</span>
      </div>
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
}
