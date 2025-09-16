'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, PlusSquare, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/upload', icon: PlusSquare, label: 'Upload', isUpload: true },
  { href: '/inbox', icon: MessageSquare, label: 'Inbox' },
  { href: '/profile', icon: User, label: 'Profile' },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 h-20 border-t bg-background/80 backdrop-blur-lg">
      <div className="mx-auto grid h-full max-w-md grid-cols-5 items-center">
        {navItems.map((item) => {
          const isActive = item.href !== '#' && pathname === item.href;
          
          if (item.isUpload) {
            return (
              <div key={item.label} className="flex justify-center items-center h-full">
                <Link
                    href={item.href}
                    className="relative -top-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-primary to-accent text-primary-foreground shadow-lg transition-transform hover:scale-110"
                >
                    <PlusSquare className="h-8 w-8" />
                    <span className="sr-only">{item.label}</span>
                </Link>
              </div>
            );
          }
          
          return (
            <Link
              href={item.href}
              key={item.label}
              className={cn(
                'relative flex flex-col items-center justify-center gap-1.5 h-full transition-colors',
                isActive ? 'text-primary font-bold' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="text-[11px]">{item.label}</span>
              {isActive && (
                <motion.div
                  className="absolute bottom-2 h-1 w-1 rounded-full bg-primary"
                  layoutId="bottom-nav-active-indicator"
                  initial={false}
                  animate={{ opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
