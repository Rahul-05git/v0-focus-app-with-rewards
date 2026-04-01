'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { TimerDisplay } from '@/components/focus/timer-display';
import { GrowingTree } from '@/components/focus/growing-tree';
import { SessionCompleteModal } from '@/components/focus/session-complete-modal';
import { useWallet } from '@/lib/hooks/use-wallet';
import { useForest } from '@/lib/hooks/use-forest';
import { useSessions } from '@/lib/hooks/use-sessions';
import { calculateEarnedCoins, type TreeType } from '@/lib/types';
import { Coins, X } from 'lucide-react';

interface SessionParams {
  duration: number;
  stake: number;
  startedAt: string;
}

export default function FocusPage() {
  const router = useRouter();
  const { addCoins, removeCoins, recordDonation } = useWallet();
  const { addTree } = useForest();
  const { addSession } = useSessions();

  const [sessionParams, setSessionParams] = useState<SessionParams | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [showGiveUpDialog, setShowGiveUpDialog] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [sessionResult, setSessionResult] = useState<{
    success: boolean;
    earnedCoins?: number;
    donatedCoins?: number;
    treeType?: TreeType;
  } | null>(null);

  // Load session params from sessionStorage
  useEffect(() => {
    const stored = sessionStorage.getItem('focusSession');
    if (stored) {
      const params = JSON.parse(stored) as SessionParams;
      setSessionParams(params);
      setRemainingSeconds(params.duration * 60);
      
      // Deduct stake immediately
      removeCoins(params.stake);
      
      setIsRunning(true);
      sessionStorage.removeItem('focusSession');
    } else {
      // No session params, redirect to home
      router.push('/');
    }
  }, [router, removeCoins]);

  // Timer countdown
  useEffect(() => {
    if (!isRunning || remainingSeconds <= 0) return;

    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Handle session complete
  useEffect(() => {
    if (remainingSeconds === 0 && sessionParams && isRunning) {
      handleSuccess();
    }
  }, [remainingSeconds, sessionParams, isRunning]);

  const handleSuccess = useCallback(() => {
    if (!sessionParams) return;
    
    setIsRunning(false);
    const earned = calculateEarnedCoins(sessionParams.duration, sessionParams.stake);
    
    // Return stake + earn bonus
    addCoins(sessionParams.stake + earned);
    
    // Add tree
    const tree = addTree(sessionParams.duration);
    
    // Record session
    addSession(
      sessionParams.duration,
      sessionParams.stake,
      true,
      earned,
      sessionParams.startedAt,
      tree
    );

    setSessionResult({
      success: true,
      earnedCoins: earned,
      treeType: tree.type,
    });
    setShowCompleteModal(true);
  }, [sessionParams, addCoins, addTree, addSession]);

  const handleGiveUp = () => {
    if (!sessionParams) return;
    
    setIsRunning(false);
    
    // Stake was already deducted when session started
    // Now record it as a donation to charity
    recordDonation(sessionParams.stake);
    
    // Record failed session
    addSession(
      sessionParams.duration,
      sessionParams.stake,
      false,
      0,
      sessionParams.startedAt
    );

    setSessionResult({
      success: false,
      donatedCoins: sessionParams.stake,
    });
    setShowCompleteModal(true);
    setShowGiveUpDialog(false);
  };

  if (!sessionParams) {
    return (
      <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
        <p className="text-muted-foreground">Loading session...</p>
      </div>
    );
  }

  const totalSeconds = sessionParams.duration * 60;
  const progress = 1 - remainingSeconds / totalSeconds;

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-background">
      {/* Stakes indicator */}
      <div className="flex items-center justify-center gap-2 bg-muted/50 py-2">
        <Coins className="h-4 w-4 text-[oklch(var(--coin-dark))]" />
        <span className="text-sm font-medium text-muted-foreground">
          {sessionParams.stake} coins at stake
        </span>
      </div>

      {/* Main focus area */}
      <div className="flex flex-1 flex-col items-center justify-center gap-8 p-6">
        {/* Timer */}
        <TimerDisplay
          remainingSeconds={remainingSeconds}
          totalSeconds={totalSeconds}
        />

        {/* Growing tree */}
        <GrowingTree progress={progress} className="h-48 w-48" />

        {/* Encouragement text */}
        <p className="text-center text-sm text-muted-foreground">
          {progress < 0.25 && "Your tree is just a seed. Keep going!"}
          {progress >= 0.25 && progress < 0.5 && "A sprout emerges. You can do this!"}
          {progress >= 0.5 && progress < 0.75 && "Your tree is growing strong!"}
          {progress >= 0.75 && progress < 1 && "Almost there! Your tree is nearly complete!"}
        </p>
      </div>

      {/* Give up button */}
      <div className="p-6 pb-8">
        <Button
          variant="ghost"
          onClick={() => setShowGiveUpDialog(true)}
          className="w-full text-muted-foreground hover:text-destructive"
        >
          <X className="mr-2 h-4 w-4" />
          Give Up
        </Button>
      </div>

      {/* Give up confirmation dialog */}
      <AlertDialog open={showGiveUpDialog} onOpenChange={setShowGiveUpDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Give up on this session?</AlertDialogTitle>
            <AlertDialogDescription>
              If you give up now, your {sessionParams.stake} coins will be donated to charity.
              Your tree will not be planted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Focusing</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleGiveUp}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Give Up
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Session complete modal */}
      {sessionResult && (
        <SessionCompleteModal
          open={showCompleteModal}
          success={sessionResult.success}
          duration={sessionParams.duration}
          earnedCoins={sessionResult.earnedCoins}
          donatedCoins={sessionResult.donatedCoins}
          treeType={sessionResult.treeType}
          onClose={() => setShowCompleteModal(false)}
        />
      )}
    </div>
  );
}
