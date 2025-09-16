'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Heart, Gift, X } from 'lucide-react';
import { liveGifts, type LiveComment, type User } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { users } from '@/lib/data';
import Image from 'next/image';
import { GiftAnimationOverlay } from './gift-animation';

interface LiveChatProps {
  comments: LiveComment[];
  streamer: User;
  onAddComment: (comment: Omit<LiveComment, 'id'>) => void;
}

export default function LiveChat({ comments, onAddComment, streamer }: LiveChatProps) {
  const [message, setMessage] = useState('');
  const [showGifts, setShowGifts] = useState(false);
  const [giftAnimationTrigger, setGiftAnimationTrigger] = useState(0);

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const currentUser = users[1]; // Mock current user

  useEffect(() => {
    //TODO: Fix this
    // if (scrollAreaRef.current) {
    //   scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    // }
  }, [comments]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onAddComment({ user: currentUser, text: message, isGift: false });
      setMessage('');
    }
  };

  const handleSendGift = (gift: { name: string; cost: number; imageUrl: string }) => {
    onAddComment({
      user: currentUser,
      text: `sent a ${gift.name}!`,
      isGift: true,
      gift,
    });
    setGiftAnimationTrigger(c => c + 1);
  };

  return (
    <div className="flex-1 flex flex-col bg-background/80 backdrop-blur-md border-t border-border">
      <GiftAnimationOverlay trigger={giftAnimationTrigger} />
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {comments.map((comment) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2 text-sm"
            >
              <Avatar className="h-8 w-8 border-2 border-primary">
                <AvatarImage src={comment.user.avatar.imageUrl} />
                <AvatarFallback>{comment.user.handle.substring(1, 2)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 rounded-lg bg-muted/50 px-3 py-2">
                <span className="font-bold text-primary">{comment.user.handle}</span>
                <p className="inline ml-2">
                  {comment.isGift && comment.gift ? (
                    <span className="flex items-center gap-1">
                      <Image src={comment.gift.imageUrl} alt={comment.gift.name} width={16} height={16} />
                      {comment.text}
                    </span>
                  ) : (
                    comment.text
                  )}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-border">
        {showGifts ? (
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-12 right-0 bg-background/80 rounded-full"
              onClick={() => setShowGifts(false)}
            >
              <X className="h-5 w-5" />
            </Button>
            <div className="grid grid-cols-4 gap-4">
              {liveGifts.map((gift) => (
                <div key={gift.name} className="flex flex-col items-center gap-2 cursor-pointer" onClick={() => handleSendGift(gift)}>
                  <div className="p-3 bg-muted rounded-lg">
                    <Image src={gift.imageUrl} alt={gift.name} width={40} height={40} />
                  </div>
                  <span className="text-xs font-semibold">{gift.name}</span>
                  <span className="text-xs text-muted-foreground">{gift.cost} coins</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              type="text"
              placeholder="Add a comment..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-muted/50 border-none"
            />
            <Button type="submit" size="icon" className="rounded-full">
              <Send className="h-5 w-5" />
            </Button>
            <Button type="button" size="icon" variant="ghost" className="rounded-full" onClick={() => handleSendGift(liveGifts[0])}>
              <Heart className="h-6 w-6 text-red-500 fill-current" />
            </Button>
            <Button type="button" size="icon" variant="ghost" className="rounded-full" onClick={() => setShowGifts(true)}>
              <Gift className="h-6 w-6 text-yellow-500" />
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
