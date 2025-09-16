import Image from 'next/image';
import Link from 'next/link';
import { liveStreams, users } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

export default function DiscoverPage() {
  const topStreamers = users.slice(0, 3);

  return (
    <div className="container mx-auto max-w-4xl p-4">
      <h1 className="text-3xl font-bold mb-6">Discover</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Top Streamers</h2>
        <div className="flex gap-6 pb-4 overflow-x-auto">
          {topStreamers.map((user) => (
            <Link href="/profile" key={user.id} className="flex flex-col items-center gap-2 w-24 flex-shrink-0">
              <Avatar className="h-20 w-20 border-2 border-primary">
                <AvatarImage src={user.avatar.imageUrl} alt={user.handle} />
                <AvatarFallback>{user.handle.substring(1, 3)}</AvatarFallback>
              </Avatar>
              <p className="text-sm font-medium truncate">{user.handle}</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Live Now</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {liveStreams.map((stream) => (
            <Link href={`/live/${stream.id}`} key={stream.id}>
              <Card className="overflow-hidden group">
                <div className="relative aspect-video">
                  <Image
                    src={stream.video.videoThumbnail.imageUrl}
                    alt={stream.video.description}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                    data-ai-hint={stream.video.videoThumbnail.imageHint}
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-2">
                    <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={stream.user.avatar.imageUrl} alt={stream.user.handle} />
                            <AvatarFallback>{stream.user.handle.substring(1, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold truncate group-hover:underline">{stream.video.description}</p>
                            <p className="text-sm text-muted-foreground">{stream.user.handle}</p>
                        </div>
                    </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
