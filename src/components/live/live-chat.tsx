'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

  const scrollViewportRef = useRef<HTMLDivElement>(null);

  const currentUser = users[1]; // Mock current user

  useEffect(() => {
    const viewport = scrollViewportRef.current;
    if (viewport) {
      // Find the direct child of the viewport, which is the scrollable container
      const scrollContainer = viewport.firstChild as HTMLDivElement;
      if (scrollContainer) {
        viewport.scrollTo({ top: scrollContainer.scrollHeight, behavior: 'smooth' });
      }
    }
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
    <div className="relative flex h-full max-h-[50vh] flex-col justify-end text-white">
      <GiftAnimationOverlay trigger={giftAnimationTrigger} />
      <ScrollArea className="flex-1 p-4" viewportRef={scrollViewportRef}>
        <div className="flex flex-col-reverse gap-3">
          <AnimatePresence initial={false}>
            {comments.slice().reverse().map((comment) => (
              <motion.div
                key={comment.id}
                layout
                initial={{ opacity: 0, x: -30, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30, scale: 0.8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="flex items-start gap-2 text-sm"
              >
                <Avatar className="h-8 w-8">
                  <AvatarImage src={comment.user.avatar.imageUrl} />
                  <AvatarFallback>{comment.user.handle.substring(1, 2)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 rounded-lg bg-black/30 px-3 py-2 backdrop-blur-sm">
                  <span className="font-bold text-white/80">{comment.user.handle}</span>
                  <p className="inline ml-2 text-white">
                    {comment.isGift && comment.gift ? (
                      <span className="flex items-center gap-1 font-semibold text-yellow-300">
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
          </AnimatePresence>
        </div>
      </ScrollArea>
      <div className="p-4 pt-2">
        {showGifts ? (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative rounded-xl border border-white/20 bg-black/50 p-4 backdrop-blur-md">
            <Button
              variant="ghost"
              size="icon"
              className="absolute -top-3 -right-3 h-7 w-7 bg-black/70 rounded-full text-white"
              onClick={() => setShowGifts(false)}
            >
              <X className="h-4 w-4" />
            </Button>
            <p className="text-center font-bold mb-4 text-white">Send a Gift</p>
            <div className="grid grid-cols-4 gap-4">
              {liveGifts.map((gift) => (
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  key={gift.name} className="flex flex-col items-center gap-2 cursor-pointer" onClick={() => handleSendGift(gift)}>
                  <div className="p-3 bg-white/10 rounded-lg transition-colors hover:bg-white/20">
                    <Image src={gift.imageUrl} alt={gift.name} width={40} height={40} />
                  </div>
                  <span className="text-xs font-semibold">{gift.name}</span>
                  <span className="text-xs text-white/70">{gift.cost} coins</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Input
              type="text"
              placeholder="Add a comment..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 bg-black/50 border-white/20 text-white placeholder:text-white/50 backdrop-blur-sm"
            />
            <motion.button whileTap={{ scale: 0.9 }}>
              <Button type="submit" size="icon" className="rounded-full bg-white/20 hover:bg-white/30">
                <Send className="h-5 w-5" />
              </Button>
            </motion.button>
             <motion.button whileTap={{ scale: 0.9 }}>
              <Button type="button" size="icon" variant="ghost" className="rounded-full hover:bg-white/20" onClick={() => handleSendGift(liveGifts[0])}>
                <Heart className="h-6 w-6 text-red-500 fill-current" />
              </Button>
            </motion.button>
             <motion.button whileTap={{ scale: 0.9 }}>
              <Button type="button" size="icon" variant="ghost" className="rounded-full hover:bg-white/20" onClick={() => setShowGifts(true)}>
                <Gift className="h-6 w-6 text-yellow-400" />
              </Button>
            </motion.button>
          </form>
        )}
      </div>
    </div>
  );
}
