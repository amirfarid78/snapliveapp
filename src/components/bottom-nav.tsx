'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, PlusSquare, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { QuikVidLogo } from '@/lib/icons';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '#', icon: Compass, label: 'Discover' },
  { href: '/upload', icon: PlusSquare, label: 'Upload', isUpload: true },
  { href: '#', icon: MessageSquare, label: 'Inbox' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-16 border-t bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-md items-center justify-around">
        {navItems.map((item) => {
          const isActive = item.href !== '#' && pathname === item.href;
          const Icon = item.href === '/upload' ? 'div' : item.icon;
          
          if (item.label === 'Discover' || item.label === 'Inbox') {
             return (
                 <div key={item.label} className="flex flex-col items-center justify-center text-muted-foreground/50 cursor-not-allowed">
                     <item.icon className="h-6 w-6" />
                     <span className="text-xs">{item.label}</span>
                 </div>
             )
          }

          if (item.isUpload) {
            return (
              <Link
                href={item.href}
                key={item.label}
                className="relative -top-3 rounded-xl bg-gradient-to-tr from-primary to-accent p-3 text-primary-foreground shadow-lg"
              >
                <PlusSquare className="h-7 w-7" />
                <span className="sr-only">{item.label}</span>
              </Link>
            );
          }
          
          return (
            <Link
              href={item.href}
              key={item.label}
              className={cn(
                'flex flex-col items-center justify-center gap-1 transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
