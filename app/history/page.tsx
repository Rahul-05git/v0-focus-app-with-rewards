'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useWallet } from '@/lib/hooks/use-wallet';
import { useForest } from '@/lib/hooks/use-forest';
import { useSessions } from '@/lib/hooks/use-sessions';
import {
  History,
  Clock,
  TreeDeciduous,
  Coins,
  Heart,
  Flame,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function HistoryPage() {
  const { wallet } = useWallet();
  const { totalTrees } = useForest();
  const { history, currentStreak, totalFocusMinutes } = useSessions();

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const successRate = history.length > 0
    ? Math.round((history.filter((s) => s.completed).length / history.length) * 100)
    : 0;

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
          <History className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">History & Stats</h1>
          <p className="text-sm text-muted-foreground">
            Track your focus journey
          </p>
        </div>
      </div>

      {/* Overall stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="flex flex-col items-center p-4">
            <Clock className="h-6 w-6 text-primary" />
            <span className="mt-2 text-2xl font-bold text-foreground">
              {formatTime(totalFocusMinutes)}
            </span>
            <span className="text-xs text-muted-foreground">Total Focus Time</span>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-center p-4">
            <TreeDeciduous className="h-6 w-6 text-[oklch(var(--forest))]" />
            <span className="mt-2 text-2xl font-bold text-foreground">{totalTrees}</span>
            <span className="text-xs text-muted-foreground">Trees Planted</span>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-center p-4">
            <Flame className="h-6 w-6 text-[oklch(var(--coin-dark))]" />
            <span className="mt-2 text-2xl font-bold text-foreground">{currentStreak}</span>
            <span className="text-xs text-muted-foreground">Day Streak</span>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-center p-4">
            <CheckCircle2 className="h-6 w-6 text-primary" />
            <span className="mt-2 text-2xl font-bold text-foreground">{successRate}%</span>
            <span className="text-xs text-muted-foreground">Success Rate</span>
          </CardContent>
        </Card>
      </div>

      {/* Wallet stats */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <Coins className="h-5 w-5 text-[oklch(var(--coin-dark))]" />
            Wallet Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Current Balance</span>
            <span className="font-semibold text-foreground">{wallet.balance} coins</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total Earned</span>
            <span className="font-semibold text-primary">+{wallet.totalEarned} coins</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Donated to Charity</span>
            <span className="flex items-center gap-1 font-semibold text-destructive">
              <Heart className="h-4 w-4" />
              {wallet.totalDonated} coins
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Session history */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Recent Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          {history.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-muted-foreground">No sessions yet</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Complete your first focus session to see it here
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.slice(0, 20).map((session) => (
                <div
                  key={session.id}
                  className={cn(
                    'flex items-center justify-between rounded-lg border p-3',
                    session.completed
                      ? 'border-primary/20 bg-primary/5'
                      : 'border-destructive/20 bg-destructive/5'
                  )}
                >
                  <div className="flex items-center gap-3">
                    {session.completed ? (
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                    ) : (
                      <XCircle className="h-5 w-5 text-destructive" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {session.duration} min session
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(session.endedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {session.completed ? (
                      <span className="text-sm font-medium text-primary">
                        +{session.earnedCoins} coins
                      </span>
                    ) : (
                      <span className="text-sm font-medium text-destructive">
                        -{session.stakeAmount} coins
                      </span>
                    )}
                    {session.treeEarned && (
                      <div className="mt-0.5 flex items-center justify-end gap-1 text-xs text-muted-foreground">
                        <TreeDeciduous className="h-3 w-3" />
                        {session.treeEarned.type}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
