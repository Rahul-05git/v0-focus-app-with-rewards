'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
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
import { Coins, X, Pause, Play } from 'lucide-react';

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
  const [isPaused, setIsPaused] = useState(false);
  const [showGiveUpDialog, setShowGiveUpDialog] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [sessionResult, setSessionResult] = useState<{
    success: boolean;
    earnedCoins?: number;
    donatedCoins?: number;
    treeType?: TreeType;
  } | null>(null);
  
  // Use ref to prevent double initialization
  const initializedRef = useRef(false);
  const sessionCompletedRef = useRef(false);

  // Load session params from sessionStorage - only once
  useEffect(() => {
    if (initializedRef.current) return;
    
    const stored = sessionStorage.getItem('focusSession');
    if (stored) {
      initializedRef.current = true;
      const params = JSON.parse(stored) as SessionParams;
      setSessionParams(params);
      setRemainingSeconds(params.duration * 60);
      
      // Deduct stake immediately
      removeCoins(params.stake);
      
      setIsRunning(true);
      sessionStorage.removeItem('focusSession');
    } else {
      // No session params, redirect to focus setup
      router.push('/focus');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // Timer countdown
  useEffect(() => {
    if (!isRunning || isPaused || remainingSeconds <= 0) return;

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
  }, [isRunning, isPaused, remainingSeconds]);

  // Handle session complete when timer reaches 0
  const handleSuccess = useCallback(() => {
    if (!sessionParams || sessionCompletedRef.current) return;
    sessionCompletedRef.current = true;
    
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

  // Handle timer reaching zero
  useEffect(() => {
    if (remainingSeconds === 0 && sessionParams && isRunning && !sessionCompletedRef.current) {
      handleSuccess();
    }
  }, [remainingSeconds, sessionParams, isRunning, handleSuccess]);

  const handleGiveUp = () => {
    if (!sessionParams || sessionCompletedRef.current) return;
    sessionCompletedRef.current = true;
    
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

  const handlePauseToggle = () => {
    setIsPaused(!isPaused);
  };

  if (!sessionParams) {
    return (
      <div className="flex h-[calc(100vh-8rem)] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-muted-foreground">Loading session...</p>
        </div>
      </div>
    );
  }

  const totalSeconds = sessionParams.duration * 60;
  const progress = totalSeconds > 0 ? 1 - remainingSeconds / totalSeconds : 0;

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-gradient-to-b from-background to-muted/30">
      {/* Stakes indicator */}
      <div className="flex items-center justify-center gap-2 border-b border-border/50 bg-card py-3 shadow-sm">
        <Coins className="h-4 w-4 text-amber-500" />
        <span className="text-sm font-medium">
          {sessionParams.stake} coins at stake
        </span>
        {isPaused && (
          <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
            PAUSED
          </span>
        )}
      </div>

      {/* Main focus area */}
      <div className="flex flex-1 flex-col items-center justify-center gap-6 p-6">
        {/* Timer */}
        <TimerDisplay
          remainingSeconds={remainingSeconds}
          totalSeconds={totalSeconds}
        />

        {/* Growing tree */}
        <div className="relative">
          <GrowingTree progress={progress} className="h-52 w-52" />
          {isPaused && (
            <div className="absolute inset-0 flex items-center justify-center rounded-full bg-background/80">
              <span className="text-lg font-semibold text-muted-foreground">Paused</span>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-xs">
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
            <div 
              className="h-full rounded-full bg-primary transition-all duration-1000 ease-linear"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {Math.round(progress * 100)}% complete
          </p>
        </div>

        {/* Encouragement text */}
        <p className="text-center text-sm text-muted-foreground">
          {progress < 0.25 && "Your tree is just a seed. Keep going!"}
          {progress >= 0.25 && progress < 0.5 && "A sprout emerges. You can do this!"}
          {progress >= 0.5 && progress < 0.75 && "Your tree is growing strong!"}
          {progress >= 0.75 && progress < 1 && "Almost there! Your tree is nearly complete!"}
          {progress >= 1 && "Congratulations! Your tree is fully grown!"}
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-3 p-6 pb-8">
        <Button
          variant="outline"
          onClick={handlePauseToggle}
          className="w-full gap-2"
        >
          {isPaused ? (
            <>
              <Play className="h-4 w-4" />
              Resume Focus
            </>
          ) : (
            <>
              <Pause className="h-4 w-4" />
              Pause
            </>
          )}
        </Button>
        
        <Button
          variant="ghost"
          onClick={() => setShowGiveUpDialog(true)}
          className="w-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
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
