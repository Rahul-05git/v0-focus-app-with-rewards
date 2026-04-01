'use client';

import { cn } from '@/lib/utils';

const durations = [
  { value: 5, label: '5m' },
  { value: 15, label: '15m' },
  { value: 25, label: '25m' },
  { value: 45, label: '45m' },
  { value: 60, label: '1h' },
  { value: 90, label: '1.5h' },
  { value: 120, label: '2h' },
];

interface DurationSelectorProps {
  value: number;
  onChange: (value: number) => void;
}

export function DurationSelector({ value, onChange }: DurationSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-muted-foreground">
        Focus Duration
      </label>
      <div className="flex flex-wrap gap-2">
        {durations.map((duration) => (
          <button
            key={duration.value}
            onClick={() => onChange(duration.value)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-medium transition-all',
              value === duration.value
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            )}
          >
            {duration.label}
          </button>
        ))}
      </div>
    </div>
  );
}
