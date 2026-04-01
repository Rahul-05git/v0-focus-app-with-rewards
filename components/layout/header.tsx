'use client';

import { useWallet } from '@/lib/hooks/use-wallet';
import { ThemeToggle } from '@/components/theme-toggle';
import { Coins, Heart } from 'lucide-react';

export function Header() {
  const { wallet } = useWallet();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-5 w-5 text-primary"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 22c-4 0-8-2-8-8 0-4 4-8 4-12 2 2 4 2 4 2s2 0 4-2c0 4 4 8 4 12 0 6-4 8-8 8z" />
              <path d="M12 22V10" />
            </svg>
          </div>
          <span className="font-semibold text-foreground">FocusBet</span>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-full bg-[oklch(var(--coin)/0.15)] px-3 py-1.5">
            <Coins className="h-4 w-4 text-[oklch(var(--coin-dark))]" />
            <span className="text-sm font-medium text-[oklch(var(--coin-dark))]">
              {wallet.balance}
            </span>
          </div>
          
          {wallet.totalDonated > 0 && (
            <div className="flex items-center gap-1.5 rounded-full bg-destructive/10 px-3 py-1.5">
              <Heart className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">
                {wallet.totalDonated}
              </span>
            </div>
          )}
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
