import { users } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function InboxPage() {
  const messages = [
    { user: users[1], message: 'Hey, love your latest video! Let\'s collab?', time: '2h ago', unread: 2 },
    { user: users[2], message: 'You are an inspiration!', time: '1d ago', unread: 0 },
    { user: users[0], message: 'Wanna join my live stream tomorrow?', time: '3d ago', unread: 0 },
  ];

  return (
    <div className="container mx-auto max-w-2xl p-4">
      <Card>
        <CardHeader>
          <CardTitle>Inbox</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-2">
            {messages.map((msg, index) => (
              <Link href="#" key={index} className="flex items-center gap-4 rounded-lg p-3 hover:bg-muted/50 transition-colors">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={msg.user.avatar.imageUrl} alt={msg.user.handle} />
                  <AvatarFallback>{msg.user.handle.substring(1, 3)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <p className="font-bold">{msg.user.handle}</p>
                    <p className="text-xs text-muted-foreground">{msg.time}</p>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-muted-foreground truncate">{msg.message}</p>
                    {msg.unread > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                        {msg.unread}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
