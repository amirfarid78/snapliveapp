'use client';

import { usePathname } from 'next/navigation';
import { BottomNav } from './bottom-nav';
import { cn } from '@/lib/utils';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const noNavRoutes = ['/live/'];
  
  const showNav = !noNavRoutes.some(route => pathname.startsWith(route));

  return (
    <div className="flex min-h-screen flex-col">
      <main className={cn('flex-1', showNav ? 'pb-16' : '')}>{children}</main>
      {showNav && <BottomNav />}
    </div>
  );
}
