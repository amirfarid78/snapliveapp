'use client';

import LiveVideo from './live-video';
import { User, Video } from '@/lib/data';
import { Progress } from '@/components/ui/progress';

interface PKBattleProps {
    streamer1: User;
    video1: Video;
    streamer2: User;
    video2: Video;
}

export function PKBattle({ streamer1, video1, streamer2, video2 }: PKBattleProps) {
    return (
        <div className="h-full w-full flex flex-col">
            <div className="flex-1 flex">
                <div className="w-1/2 h-full relative">
                    <LiveVideo user={streamer1} video={video1} isPK />
                </div>
                <div className="w-1/2 h-full relative">
                    <LiveVideo user={streamer2} video={video2} isPK />
                </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                 <div className="text-4xl font-bold text-white bg-black/30 p-4 rounded-full border-2 border-primary shadow-lg">VS</div>
            </div>
            <div className="absolute top-4 left-0 right-0 px-4 z-10">
                <div className="flex items-center gap-4">
                    <span className="text-white font-bold text-lg">55%</span>
                    <Progress value={55} className="w-full h-3 bg-red-500/50 [&>div]:bg-red-500" />
                    <Progress value={45} className="w-full h-3 bg-blue-500/50 [&>div]:bg-blue-500" />
                     <span className="text-white font-bold text-lg">45%</span>
                </div>
            </div>
        </div>
    )
}
