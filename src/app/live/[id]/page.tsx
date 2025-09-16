'use client';

import { useState, use } from 'react';
import { liveStreams, type LiveComment } from '@/lib/data';
import LiveVideo from '@/components/live/live-video';
import LiveChat from '@/components/live/live-chat';
import { useParams } from 'next/navigation';

export default function LivePage() {
  const params = useParams<{ id: string }>();
  const liveStream = liveStreams.find((stream) => stream.id === params.id);
  const [comments, setComments] = useState<LiveComment[]>(liveStream?.comments || []);

  if (!liveStream) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Live stream not found.</p>
      </div>
    );
  }

  const addComment = (comment: Omit<LiveComment, 'id'>) => {
    const newComment = { ...comment, id: (comments.length + 1).toString() };
    setComments((prev) => [...prev, newComment]);
  };

  return (
    <div className="h-screen w-full relative">
        <LiveVideo video={liveStream.video} user={liveStream.user} />
        <div className="absolute inset-0 flex flex-col justify-end">
            <LiveChat comments={comments} onAddComment={addComment} streamer={liveStream.user} />
        </div>
    </div>
  );
}
