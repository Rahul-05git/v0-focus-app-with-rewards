'use client';

import { cn } from '@/lib/utils';
import { Coins, AlertCircle } from 'lucide-react';

const stakes = [
  { value: 10, label: '10' },
  { value: 25, label: '25' },
  { value: 50, label: '50' },
  { value: 100, label: '100' },
  { value: 200, label: '200' },
];

interface StakesSelectorProps {
  value: number;
  onChange: (value: number) => void;
  balance: number;
}

export function StakesSelector({ value, onChange, balance }: StakesSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-muted-foreground">
          Stake Amount
        </label>
        <span className="text-xs text-muted-foreground">
          If you fail, this goes to charity
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {stakes.map((stake) => {
          const canAfford = balance >= stake.value;
          return (
            <button
              key={stake.value}
              onClick={() => canAfford && onChange(stake.value)}
              disabled={!canAfford}
              className={cn(
                'flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all',
                value === stake.value
                  ? 'bg-[oklch(var(--coin))] text-[oklch(var(--coin-dark))] shadow-md'
                  : canAfford
                    ? 'bg-muted text-muted-foreground hover:bg-muted/80'
                    : 'cursor-not-allowed bg-muted/50 text-muted-foreground/50'
              )}
            >
              <Coins className="h-3.5 w-3.5" />
              {stake.label}
            </button>
          );
        })}
      </div>
      {balance < 10 && (
        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          <span>Not enough coins to start a session</span>
        </div>
      )}
    </div>
  );
}
