'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useWallet } from '@/lib/hooks/use-wallet';
import { useForest } from '@/lib/hooks/use-forest';
import { useSessions } from '@/lib/hooks/use-sessions';
import { 
  TreeDeciduous, 
  Coins, 
  Heart, 
  Target,
  Flame,
  Clock,
  TrendingUp,
  ArrowRight,
  Shield,
  Trophy
} from 'lucide-react';

export default function HomePage() {
  const { wallet } = useWallet();
  const { totalTrees } = useForest();
  const { currentStreak, todaysFocusMinutes, sessions } = useSessions();

  const totalSessions = sessions.history.length;
  const successfulSessions = sessions.history.filter(s => s.completed).length;
  const totalFocusHours = Math.floor(sessions.totalFocusMinutes / 60);

  return (
    <div className="flex flex-col gap-6 p-4 pb-24">
      {/* Hero Section */}
      <div className="flex flex-col items-center gap-4 pt-8 text-center">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-transparent shadow-inner">
            <TreeDeciduous className="h-12 w-12 text-primary" />
          </div>
          {currentStreak > 0 && (
            <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 shadow-lg">
              <span className="text-xs font-bold text-white">{currentStreak}</span>
            </div>
          )}
        </div>
        <div>
          <h1 className="text-balance text-3xl font-bold text-foreground">FocusBet</h1>
          <p className="mt-1 text-pretty text-muted-foreground">
            Beat phone addiction. Grow your forest.
          </p>
        </div>
      </div>

      {/* Quick Action */}
      <Link href="/focus" className="block">
        <Card className="border-2 border-primary/30 bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 transition-all hover:border-primary/50 hover:shadow-lg">
          <CardContent className="flex items-center justify-between p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20">
                <Target className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Start Focus Session</h2>
                <p className="text-sm text-muted-foreground">
                  Set timer, block apps, earn rewards
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-primary" />
          </CardContent>
        </Card>
      </Link>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-900/30">
              <Flame className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{currentStreak}</p>
              <p className="text-xs text-muted-foreground">Day Streak</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <Clock className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{todaysFocusMinutes}</p>
              <p className="text-xs text-muted-foreground">Min Today</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30">
              <TreeDeciduous className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{totalTrees}</p>
              <p className="text-xs text-muted-foreground">Trees Planted</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-900/30">
              <Coins className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{wallet.balance}</p>
              <p className="text-xs text-muted-foreground">Coins</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Wallet & Charity Card */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-rose-50 pb-3 dark:from-amber-950/30 dark:to-rose-950/30">
          <CardTitle className="flex items-center gap-2 text-base">
            <Trophy className="h-4 w-4 text-amber-500" />
            Your Impact
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-4 pt-4">
          <div className="text-center">
            <p className="text-xl font-bold text-foreground">{totalFocusHours}h</p>
            <p className="text-xs text-muted-foreground">Total Focus</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-emerald-600">{successfulSessions}</p>
            <p className="text-xs text-muted-foreground">Wins</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1">
              <Heart className="h-4 w-4 text-rose-500" />
              <p className="text-xl font-bold text-rose-600">{wallet.totalDonated}</p>
            </div>
            <p className="text-xs text-muted-foreground">Donated</p>
          </div>
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">How It Works</CardTitle>
          <CardDescription>Beat phone addiction with stakes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              1
            </div>
            <div>
              <p className="font-medium text-foreground">Choose apps to block</p>
              <p className="text-sm text-muted-foreground">Select which apps distract you most</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              2
            </div>
            <div>
              <p className="font-medium text-foreground">Set your stake</p>
              <p className="text-sm text-muted-foreground">Put coins on the line for motivation</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
              3
            </div>
            <div>
              <p className="font-medium text-foreground">Stay focused</p>
              <p className="text-sm text-muted-foreground">
                <span className="text-emerald-600">Win:</span> Earn coins + plant a tree
                <br />
                <span className="text-rose-600">Lose:</span> Stake goes to charity
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Motivation */}
      <p className="text-balance text-center text-sm text-muted-foreground">
        Every minute focused is a victory over distraction.
        Build your forest, one session at a time.
      </p>
    </div>
  );
}
