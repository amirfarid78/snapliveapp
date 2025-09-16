'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const giftEmojis = ['💖', '💎', '🚀', '🔥', '👑'];

interface Gift {
  id: number;
  emoji: string;
  x: number;
  y: number;
}

export const GiftAnimationOverlay = ({ trigger }: { trigger: number }) => {
  const [gifts, setGifts] = useState<Gift[]>([]);

  useEffect(() => {
    if (trigger > 0) {
      const newGift: Gift = {
        id: Date.now(),
        emoji: giftEmojis[Math.floor(Math.random() * giftEmojis.length)],
        x: Math.random() * 80 + 10,
        y: Math.random() * 20 + 70,
      };
      setGifts((currentGifts) => [...currentGifts, newGift]);

      setTimeout(() => {
        setGifts((currentGifts) => currentGifts.filter((g) => g.id !== newGift.id));
      }, 3000);
    }
  }, [trigger]);

  return (
    <AnimatePresence>
      {gifts.map((gift) => (
        <motion.div
          key={gift.id}
          initial={{ opacity: 1, y: 0, scale: 0.5 }}
          animate={{ opacity: 0, y: -200, scale: 1.5 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            left: `${gift.x}%`,
            bottom: `${100 - gift.y}%`,
            fontSize: '2rem',
            pointerEvents: 'none',
          }}
        >
          {gift.emoji}
        </motion.div>
      ))}
    </AnimatePresence>
  );
};
