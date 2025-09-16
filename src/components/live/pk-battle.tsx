'use client';

import LiveVideo from './live-video';
import { User, Video } from '@/lib/data';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';

interface PKBattleProps {
    streamer1: User;
    video1: Video;
    streamer2: User;
    video2: Video;
}

export function PKBattle({ streamer1, video1, streamer2, video2 }: PKBattleProps) {
    return (
        <div className="h-full w-full flex flex-col bg-black">
            <div className="absolute top-4 left-0 right-0 px-4 z-10">
                <div className="flex items-center gap-4">
                    <span className="text-white font-bold text-lg">55%</span>
                    <Progress value={55} className="w-full h-3 bg-red-500/50 [&>div]:bg-gradient-to-r [&>div]:from-red-500 [&>div]:to-red-400" />
                    <Progress value={45} className="w-full h-3 bg-blue-500/50 [&>div]:bg-gradient-to-l [&>div]:from-blue-500 [&>div]:to-blue-400 rotate-180" />
                     <span className="text-white font-bold text-lg">45%</span>
                </div>
            </div>
            <div className="flex-1 flex">
                <div className="w-1/2 h-full relative">
                    <LiveVideo user={streamer1} video={video1} isPK />
                </div>
                <div className="w-1/2 h-full relative">
                    <LiveVideo user={streamer2} video={video2} isPK />
                </div>
            </div>
            <motion.div 
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                 <div className="text-5xl font-extrabold text-white bg-gradient-to-br from-primary to-accent p-4 rounded-full border-4 border-white/50 shadow-2xl"
                    style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.5)'}}
                 >VS</div>
            </motion.div>
        </div>
    )
}
