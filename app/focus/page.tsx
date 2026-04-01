'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useWallet } from '@/lib/hooks/use-wallet';
import { useSessions } from '@/lib/hooks/use-sessions';
import { useBlockedApps } from '@/lib/hooks/use-blocked-apps';
import { AVAILABLE_APPS, calculateEarnedCoins, getTreeTypeForDuration } from '@/lib/types';
import { 
  Target, 
  Clock, 
  TrendingUp, 
  Shield, 
  Play, 
  Coins,
  CheckCircle2,
  XCircle,
  Flame,
  Timer
} from 'lucide-react';
import { cn } from '@/lib/utils';

const DURATION_OPTIONS = [
  { value: 15, label: '15 min', description: 'Quick focus' },
  { value: 25, label: '25 min', description: 'Pomodoro' },
  { value: 45, label: '45 min', description: 'Deep work' },
  { value: 60, label: '1 hour', description: 'Extended' },
  { value: 90, label: '1.5 hrs', description: 'Marathon' },
  { value: 120, label: '2 hours', description: 'Ultra focus' },
];

const STAKE_OPTIONS = [10, 25, 50, 75, 100, 150];

export default function FocusPage() {
  const router = useRouter();
  const { wallet } = useWallet();
  const { currentStreak, todaysFocusMinutes, sessions } = useSessions();
  const { selectedApps, appStats, toggleApp, getAppSuccessRate } = useBlockedApps();
  
  const [duration, setDuration] = useState(25);
  const [stake, setStake] = useState(25);

  const canStart = wallet.balance >= stake && selectedApps.length > 0;
  const earnedCoins = calculateEarnedCoins(duration, stake);
  const treeType = getTreeTypeForDuration(duration);

  // Calculate overall stats
  const totalSessions = sessions.history.length;
  const successfulSessions = sessions.history.filter(s => s.completed).length;
  const overallSuccessRate = totalSessions > 0 
    ? Math.round((successfulSessions / totalSessions) * 100) 
    : 0;

  const handleStartSession = () => {
    sessionStorage.setItem('focusSession', JSON.stringify({
      duration,
      stake,
      startedAt: new Date().toISOString(),
      blockedApps: selectedApps,
    }));
    router.push('/timer');
  };

  // Group apps by category
  const socialApps = AVAILABLE_APPS.filter(app => app.category === 'social');
  const entertainmentApps = AVAILABLE_APPS.filter(app => app.category === 'entertainment' || app.category === 'gaming');

  return (
    <div className="flex flex-col gap-4 p-4 pb-24">
      {/* Header Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="flex flex-col items-center justify-center p-4">
            <Flame className="mb-1 h-5 w-5 text-orange-500" />
            <span className="text-2xl font-bold text-foreground">{currentStreak}</span>
            <span className="text-xs text-muted-foreground">Day Streak</span>
          </CardContent>
        </Card>
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="flex flex-col items-center justify-center p-4">
            <Clock className="mb-1 h-5 w-5 text-primary" />
            <span className="text-2xl font-bold text-foreground">{todaysFocusMinutes}</span>
            <span className="text-xs text-muted-foreground">Min Today</span>
          </CardContent>
        </Card>
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
          <CardContent className="flex flex-col items-center justify-center p-4">
            <TrendingUp className="mb-1 h-5 w-5 text-emerald-500" />
            <span className="text-2xl font-bold text-foreground">{overallSuccessRate}%</span>
            <span className="text-xs text-muted-foreground">Success</span>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="setup" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="setup" className="gap-2">
            <Target className="h-4 w-4" />
            New Session
          </TabsTrigger>
          <TabsTrigger value="apps" className="gap-2">
            <Shield className="h-4 w-4" />
            Apps to Block
          </TabsTrigger>
        </TabsList>

        <TabsContent value="setup" className="mt-4 space-y-4">
          {/* Duration Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Timer className="h-4 w-4 text-primary" />
                Focus Duration
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                {DURATION_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setDuration(option.value)}
                    className={cn(
                      'flex flex-col items-center rounded-xl border-2 p-3 transition-all',
                      duration === option.value
                        ? 'border-primary bg-primary/10 shadow-md'
                        : 'border-border bg-card hover:border-primary/50'
                    )}
                  >
                    <span className={cn(
                      'text-lg font-bold',
                      duration === option.value ? 'text-primary' : 'text-foreground'
                    )}>
                      {option.label}
                    </span>
                    <span className="text-xs text-muted-foreground">{option.description}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stake Selection */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Coins className="h-4 w-4 text-amber-500" />
                Stake Amount
              </CardTitle>
              <CardDescription>
                Balance: {wallet.balance} coins
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2">
                {STAKE_OPTIONS.map((amount) => {
                  const canAfford = wallet.balance >= amount;
                  return (
                    <button
                      key={amount}
                      onClick={() => canAfford && setStake(amount)}
                      disabled={!canAfford}
                      className={cn(
                        'rounded-xl border-2 p-3 transition-all',
                        stake === amount
                          ? 'border-amber-500 bg-amber-500/10 shadow-md'
                          : canAfford
                          ? 'border-border bg-card hover:border-amber-500/50'
                          : 'cursor-not-allowed border-border bg-muted opacity-50'
                      )}
                    >
                      <span className={cn(
                        'text-lg font-bold',
                        stake === amount ? 'text-amber-600' : 'text-foreground'
                      )}>
                        {amount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Selected Apps Preview */}
          {selectedApps.length > 0 && (
            <Card className="border-rose-200/50 bg-rose-50/50 dark:border-rose-900/30 dark:bg-rose-950/20">
              <CardContent className="py-4">
                <div className="mb-2 flex items-center gap-2">
                  <Shield className="h-4 w-4 text-rose-500" />
                  <span className="text-sm font-medium text-foreground">Blocking {selectedApps.length} apps</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedApps.map((appId) => {
                    const app = AVAILABLE_APPS.find(a => a.id === appId);
                    return app ? (
                      <Badge key={appId} variant="secondary" className="text-xs">
                        {app.icon} {app.name}
                      </Badge>
                    ) : null;
                  })}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Session Preview */}
          <Card className="border-2 border-dashed border-primary/30">
            <CardContent className="space-y-3 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Tree reward:</span>
                <Badge variant="outline" className="capitalize">{treeType}</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                  If you succeed:
                </span>
                <span className="font-semibold text-emerald-600">+{earnedCoins} coins</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <XCircle className="h-3 w-3 text-rose-500" />
                  If you give up:
                </span>
                <span className="font-semibold text-rose-600">-{stake} to charity</span>
              </div>
            </CardContent>
          </Card>

          {/* Start Button */}
          <Button
            onClick={handleStartSession}
            disabled={!canStart}
            className="w-full gap-2 py-6 text-lg shadow-lg"
            size="lg"
          >
            <Play className="h-5 w-5" />
            Start Focus Session
          </Button>

          {!canStart && selectedApps.length === 0 && (
            <p className="text-center text-sm text-muted-foreground">
              Select at least one app to block in the &quot;Apps to Block&quot; tab
            </p>
          )}
        </TabsContent>

        <TabsContent value="apps" className="mt-4 space-y-4">
          {/* Social Media */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Social Media</CardTitle>
              <CardDescription>Select apps you want to avoid</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {socialApps.map((app) => {
                const isSelected = selectedApps.includes(app.id);
                const successRate = getAppSuccessRate(app.id);
                const stats = appStats[app.id];
                
                return (
                  <button
                    key={app.id}
                    onClick={() => toggleApp(app.id)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl border-2 p-3 transition-all',
                      isSelected
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/30'
                        : 'border-border bg-card hover:border-rose-300'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{app.icon}</span>
                      <div className="text-left">
                        <p className="font-medium text-foreground">{app.name}</p>
                        {stats && (
                          <p className="text-xs text-muted-foreground">
                            {stats.totalMinutes} min blocked
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {successRate !== null && (
                        <Badge 
                          variant={successRate >= 70 ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {successRate}%
                        </Badge>
                      )}
                      <div className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full border-2',
                        isSelected
                          ? 'border-rose-500 bg-rose-500'
                          : 'border-muted-foreground/30'
                      )}>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Entertainment */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Entertainment</CardTitle>
              <CardDescription>Streaming and gaming platforms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {entertainmentApps.map((app) => {
                const isSelected = selectedApps.includes(app.id);
                const successRate = getAppSuccessRate(app.id);
                const stats = appStats[app.id];
                
                return (
                  <button
                    key={app.id}
                    onClick={() => toggleApp(app.id)}
                    className={cn(
                      'flex w-full items-center justify-between rounded-xl border-2 p-3 transition-all',
                      isSelected
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/30'
                        : 'border-border bg-card hover:border-rose-300'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{app.icon}</span>
                      <div className="text-left">
                        <p className="font-medium text-foreground">{app.name}</p>
                        {stats && (
                          <p className="text-xs text-muted-foreground">
                            {stats.totalMinutes} min blocked
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {successRate !== null && (
                        <Badge 
                          variant={successRate >= 70 ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {successRate}%
                        </Badge>
                      )}
                      <div className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full border-2',
                        isSelected
                          ? 'border-rose-500 bg-rose-500'
                          : 'border-muted-foreground/30'
                      )}>
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* App blocking info */}
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">How it works:</strong> Select the apps you struggle with. 
              During focus sessions, commit to staying away from them. Your success rate for each app 
              is tracked to help you understand your habits.
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
