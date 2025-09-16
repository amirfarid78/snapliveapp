'use client';

import { useState } from 'react';
import { liveStreams, users, type LiveComment } from '@/lib/data';
import LiveVideo from '@/components/live/live-video';
import LiveChat from '@/components/live/live-chat';
import { useParams } from 'next/navigation';
import { PKBattle } from '@/components/live/pk-battle';
import { Button } from '@/components/ui/button';
import { Swords } from 'lucide-react';

export default function LivePage() {
  const params = useParams<{ id: string }>();
  const liveStream = liveStreams.find((stream) => stream.id === params.id);
  const [comments, setComments] = useState<LiveComment[]>(
    liveStream?.comments || []
  );
  const [isPKBattle, setIsPKBattle] = useState(false);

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

  const opponent = users.find(u => u.id !== liveStream.user.id) || users[1];

  return (
    <div className="h-screen w-full relative bg-black">
      {isPKBattle ? (
        <PKBattle streamer1={liveStream.user} video1={liveStream.video} streamer2={opponent} video2={liveStreams[1].video} />
      ) : (
        <LiveVideo video={liveStream.video} user={liveStream.user} />
      )}

      <div className="absolute top-20 right-4 z-20">
          <Button onClick={() => setIsPKBattle(!isPKBattle)} size="sm" className="bg-black/30 backdrop-blur-sm">
            <Swords className="h-4 w-4 mr-2" />
            {isPKBattle ? 'End PK' : 'Start PK Battle'}
          </Button>
      </div>

      <div className="absolute inset-0 flex flex-col justify-end">
        <LiveChat
          comments={comments}
          onAddComment={addComment}
          streamer={liveStream.user}
        />
      </div>
    </div>
  );
}
