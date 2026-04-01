'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Target, TreeDeciduous, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/focus', label: 'Focus', icon: Target },
  { href: '/forest', label: 'Forest', icon: TreeDeciduous },
  { href: '/history', label: 'Stats', icon: BarChart3 },
];

export function BottomNav() {
  const pathname = usePathname();

  // Hide nav on active timer session page
  if (pathname === '/timer') {
    return null;
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pb-[env(safe-area-inset-bottom)]">
      <div className="flex h-16 items-center justify-around px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || 
            (item.href === '/focus' && pathname.startsWith('/focus'));
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className={cn('h-5 w-5', isActive && 'text-primary')} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
