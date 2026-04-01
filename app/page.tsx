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
import { calculateEarnedCoins, getTreeTypeForDuration } from '@/lib/types';
import { Play, TreeDeciduous, Coins, Heart, Sparkles } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { wallet } = useWallet();
  const { totalTrees } = useForest();
  const { currentStreak, todaysFocusMinutes } = useSessions();
  
  const [duration, setDuration] = useState(25);
  const [stake, setStake] = useState(25);

  const canStart = wallet.balance >= stake;
  const earnedCoins = calculateEarnedCoins(duration, stake);
  const treeType = getTreeTypeForDuration(duration);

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
    <div className="flex flex-col gap-6 p-4 pb-8">
      {/* Hero section */}
      <div className="flex flex-col items-center gap-3 pt-6 text-center">
        <div className="relative">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/5 shadow-inner">
            <TreeDeciduous className="h-10 w-10 text-primary" />
          </div>
          <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 shadow-md">
            <Sparkles className="h-3 w-3 text-white" />
          </div>
        </div>
        <div>
          <h1 className="text-balance text-2xl font-bold text-foreground">Ready to Focus?</h1>
          <p className="mt-1 text-pretty text-sm text-muted-foreground">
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

      {/* Wallet Balance */}
      <Card className="border-amber-200/50 bg-gradient-to-r from-amber-50 to-orange-50 dark:border-amber-900/30 dark:from-amber-950/30 dark:to-orange-950/30">
        <CardContent className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/50">
              <Coins className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Your Balance</p>
              <p className="text-xl font-bold text-foreground">{wallet.balance} coins</p>
            </div>
          </div>
          {wallet.totalDonated > 0 && (
            <div className="text-right">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Heart className="h-3 w-3 text-rose-500" />
                <span>Donated</span>
              </div>
              <p className="font-semibold text-rose-600 dark:text-rose-400">{wallet.totalDonated}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Session Setup Card */}
      <Card className="overflow-hidden border-2 border-primary/20 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent pb-4">
          <CardTitle className="flex items-center gap-2">
            <Play className="h-5 w-5 text-primary" />
            Start a Session
          </CardTitle>
          <CardDescription>
            Choose your focus duration and stake amount
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-2">
          <DurationSelector value={duration} onChange={setDuration} />
          
          <StakesSelector
            value={stake}
            onChange={setStake}
            balance={wallet.balance}
          />

          {/* Session preview */}
          <div className="space-y-3 rounded-xl bg-muted/50 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Session Preview
            </h4>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <TreeDeciduous className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Tree type:</span>
              </div>
              <span className="font-medium capitalize text-primary">{treeType}</span>
            </div>
            <div className="h-px bg-border" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">If you succeed:</span>
              <span className="font-semibold text-primary">
                +{earnedCoins} coins + 1 tree
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">If you give up:</span>
              <span className="font-semibold text-destructive">
                -{stake} coins to charity
              </span>
            </div>
          </div>

          <Button
            onClick={handleStartFocus}
            disabled={!canStart}
            className="w-full gap-2 py-6 text-lg shadow-lg transition-all hover:shadow-xl"
            size="lg"
          >
            <Play className="h-5 w-5" />
            Start Focus Session
          </Button>

          {!canStart && (
            <p className="text-center text-sm text-destructive">
              Not enough coins. Lower your stake or complete more sessions!
            </p>
          )}
        </CardContent>
      </Card>

      {/* Motivation text */}
      <p className="text-balance text-center text-sm text-muted-foreground">
        Every minute of focus is a step towards a better you.
        Your trees and charity contributions make a difference.
      </p>
    </div>
  );
}
