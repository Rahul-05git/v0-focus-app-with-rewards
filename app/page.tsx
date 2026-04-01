'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DurationSelector } from '@/components/focus/duration-selector';
import { StakesSelector } from '@/components/focus/stakes-selector';
import { QuickStats } from '@/components/focus/quick-stats';
import { useWallet } from '@/lib/hooks/use-wallet';
import { useForest } from '@/lib/hooks/use-forest';
import { useSessions } from '@/lib/hooks/use-sessions';
import { Play, TreeDeciduous } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { wallet } = useWallet();
  const { totalTrees } = useForest();
  const { currentStreak, todaysFocusMinutes } = useSessions();
  
  const [duration, setDuration] = useState(25);
  const [stake, setStake] = useState(25);

  const canStart = wallet.balance >= stake;

  const handleStartFocus = () => {
    // Store session params in sessionStorage for the focus page
    sessionStorage.setItem('focusSession', JSON.stringify({
      duration,
      stake,
      startedAt: new Date().toISOString(),
    }));
    router.push('/focus');
  };

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Hero section */}
      <div className="flex flex-col items-center gap-3 pt-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <TreeDeciduous className="h-8 w-8 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Ready to Focus?</h1>
          <p className="text-sm text-muted-foreground">
            Stay focused, grow trees, support charity
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <QuickStats
        currentStreak={currentStreak}
        todaysFocusMinutes={todaysFocusMinutes}
        totalTrees={totalTrees}
      />

      {/* Session Setup Card */}
      <Card className="border-2 border-primary/20">
        <CardHeader className="pb-4">
          <CardTitle>Start a Session</CardTitle>
          <CardDescription>
            Choose your focus duration and stake amount
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <DurationSelector value={duration} onChange={setDuration} />
          
          <StakesSelector
            value={stake}
            onChange={setStake}
            balance={wallet.balance}
          />

          {/* Session preview */}
          <div className="rounded-lg bg-muted/50 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">If you succeed:</span>
              <span className="font-medium text-primary">
                +{10 + Math.floor(duration / 15) * 5 + Math.floor(stake * 0.2)} coins + 1 tree
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">If you give up:</span>
              <span className="font-medium text-destructive">
                -{stake} coins to charity
              </span>
            </div>
          </div>

          <Button
            onClick={handleStartFocus}
            disabled={!canStart}
            className="w-full gap-2 py-6 text-lg"
            size="lg"
          >
            <Play className="h-5 w-5" />
            Start Focus Session
          </Button>
        </CardContent>
      </Card>

      {/* Motivation text */}
      <p className="text-center text-sm text-muted-foreground">
        Every minute of focus is a step towards a better you.
        <br />
        Your trees and charity contributions make a difference.
      </p>
    </div>
  );
}
