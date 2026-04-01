'use client';

import { Flame, Clock, TreeDeciduous } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface QuickStatsProps {
  currentStreak: number;
  todaysFocusMinutes: number;
  totalTrees: number;
}

export function QuickStats({ currentStreak, todaysFocusMinutes, totalTrees }: QuickStatsProps) {
  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  return (
    <div className="grid grid-cols-3 gap-3">
      <Card className="flex flex-col items-center gap-1 p-4">
        <Flame className="h-5 w-5 text-[oklch(var(--coin-dark))]" />
        <span className="text-2xl font-bold text-foreground">{currentStreak}</span>
        <span className="text-xs text-muted-foreground">Day Streak</span>
      </Card>
      
      <Card className="flex flex-col items-center gap-1 p-4">
        <Clock className="h-5 w-5 text-primary" />
        <span className="text-2xl font-bold text-foreground">{formatTime(todaysFocusMinutes)}</span>
        <span className="text-xs text-muted-foreground">Today</span>
      </Card>
      
      <Card className="flex flex-col items-center gap-1 p-4">
        <TreeDeciduous className="h-5 w-5 text-[oklch(var(--forest))]" />
        <span className="text-2xl font-bold text-foreground">{totalTrees}</span>
        <span className="text-xs text-muted-foreground">Trees</span>
      </Card>
    </div>
  );
}
