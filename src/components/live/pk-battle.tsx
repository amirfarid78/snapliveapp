'use client';

import LiveVideo from './live-video';
import { User, Video } from '@/lib/data';
import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';

interface PKBattleProps {
    streamer1: User;
    video1: Video;
    streamer2: User;
    video2: Video;
}

export function PKBattle({ streamer1, video1, streamer2, video2 }: PKBattleProps) {
    // In a real app, these scores would come from a real-time backend
    const score1 = 55;
    const score2 = 45;

    return (
        <div className="h-full w-full flex flex-col bg-black">
            <div className="absolute top-0 left-0 right-0 z-10 p-2 sm:p-4">
                 <div className="relative flex justify-between items-center text-white mb-2">
                    <Link href="/profile" className="flex items-center gap-2">
                        <Avatar className="h-8 w-8 sm:h-9 sm:w-9 border-2 border-red-500">
                          <AvatarImage src={streamer1.avatar.imageUrl} alt={streamer1.handle} />
                          <AvatarFallback>{streamer1.handle.substring(1, 2)}</AvatarFallback>
                        </Avatar>
                        <h3 className="font-bold text-xs sm:text-sm">{streamer1.handle}</h3>
                    </Link>
                    <Link href="/profile" className="flex items-center gap-2">
                        <h3 className="font-bold text-xs sm:text-sm">{streamer2.handle}</h3>
                        <Avatar className="h-8 w-8 sm:h-9 sm:w-9 border-2 border-blue-500">
                          <AvatarImage src={streamer2.avatar.imageUrl} alt={streamer2.handle} />
                          <AvatarFallback>{streamer2.handle.substring(1, 2)}</AvatarFallback>
                        </Avatar>
                    </Link>
                </div>
                <div className="relative w-full h-4 sm:h-5 rounded-full overflow-hidden flex items-center bg-black/30 backdrop-blur-sm border-2 border-white/20 shadow-lg">
                    <motion.div 
                        className="bg-gradient-to-r from-red-500 via-pink-500 to-rose-400 h-full flex items-center justify-start pl-2 sm:pl-3"
                        initial={{ width: '50%' }}
                        animate={{ width: `${score1}%` }}
                        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    >
                        <span className="text-white font-bold text-[10px] sm:text-xs drop-shadow-md">{score1}%</span>
                    </motion.div>
                    <motion.div 
                        className="bg-gradient-to-l from-blue-500 via-cyan-500 to-teal-400 h-full flex items-center justify-end pr-2 sm:pr-3"
                        initial={{ width: '50%' }}
                        animate={{ width: `${score2}%` }}
                        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                    >
                         <span className="text-white font-bold text-[10px] sm:text-xs drop-shadow-md">{score2}%</span>
                    </motion.div>
                </div>
            </div>
            <div className="flex-1 flex pt-[80px] sm:pt-[90px] relative">
                <div className="w-1/2 h-full relative">
                    <LiveVideo user={streamer1} video={video1} isPK />
                </div>
                <div className="w-1/2 h-full relative">
                    <LiveVideo user={streamer2} video={video2} isPK />
                </div>
                <motion.div
                  initial={{ scale: 0, opacity: 0, rotate: -90 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.2 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                >
                    <div 
                        className="text-5xl sm:text-7xl font-black text-white rounded-full bg-gradient-to-br from-primary/50 to-accent/50 p-4 sm:p-6 border-4 border-white/30 shadow-[0_0_30px_hsl(var(--primary)),_0_0_50px_hsl(var(--accent))]"
                        style={{ textShadow: '0 0 10px rgba(255,255,255,0.7), 0 0 20px rgba(255,255,255,0.5)'}}
                    >
                        VS
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
