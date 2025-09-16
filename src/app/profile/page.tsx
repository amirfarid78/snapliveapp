import Image from 'next/image';
import Link from 'next/link';
import { Grid3x3, Heart, Lock, UserPlus, Settings } from 'lucide-react';

import { users, profileVideos } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function ProfilePage() {
  const user = users[0]; // Using a mock user

  const formatCount = (num: number) => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="container mx-auto max-w-2xl p-4">
      <header className="relative flex flex-col items-center">
        <Link href="/settings" className="absolute top-0 right-0">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </Link>
        <Avatar className="h-24 w-24 border-4 border-background">
          <AvatarImage src={user.avatar.imageUrl} alt={user.handle} data-ai-hint={user.avatar.imageHint} />
          <AvatarFallback>{user.handle.substring(1, 3)}</AvatarFallback>
        </Avatar>
        <h1 className="mt-2 text-xl font-bold">{user.handle}</h1>
      </header>
      
      <div className="mt-6 flex justify-around text-center">
        <div>
          <p className="font-bold text-lg">{formatCount(user.following)}</p>
          <p className="text-sm text-muted-foreground">Following</p>
        </div>
        <div>
          <p className="font-bold text-lg">{formatCount(user.followers)}</p>
          <p className="text-sm text-muted-foreground">Followers</p>
        </div>
        <div>
          <p className="font-bold text-lg">{formatCount(user.likes)}</p>
          <p className="text-sm text-muted-foreground">Likes</p>
        </div>
      </div>

      <p className="mt-4 text-center text-sm">{user.bio}</p>

      <div className="mt-6 flex justify-center gap-2">
        <Button className="flex-1 bg-primary hover:bg-primary/90">Follow</Button>
        <Button variant="outline" className="flex-1">Message</Button>
        <Button variant="outline" size="icon">
          <UserPlus className="h-4 w-4" />
        </Button>
      </div>

      <Tabs defaultValue="videos" className="mt-8 w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="videos"><Grid3x3 className="h-5 w-5"/></TabsTrigger>
          <TabsTrigger value="liked"><Heart className="h-5 w-5"/></TabsTrigger>
          <TabsTrigger value="private" disabled><Lock className="h-5 w-5"/></TabsTrigger>
        </TabsList>
        <TabsContent value="videos">
            <div className="grid grid-cols-3 gap-1">
                {profileVideos.map((video, index) => (
                    <Link href="/" key={index} className="relative aspect-[3/4] overflow-hidden rounded-md">
                        <Image
                         src={video.imageUrl}
                         alt={video.description}
                         fill
                         className="object-cover"
                         data-ai-hint={video.imageHint}
                        />
                    </Link>
                ))}
            </div>
        </TabsContent>
        <TabsContent value="liked">
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <Heart className="h-16 w-16 text-muted-foreground/50"/>
                <h3 className="mt-4 text-lg font-bold">Liked Videos</h3>
                <p className="text-sm text-muted-foreground">Your liked videos will appear here.</p>
            </div>
        </TabsContent>
      </Tabs>

    </div>
  );
}
