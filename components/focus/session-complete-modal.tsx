'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { TreeDeciduous, Coins, Heart, Home, RotateCcw } from 'lucide-react';
import { type TreeType } from '@/lib/types';

interface SessionCompleteModalProps {
  open: boolean;
  success: boolean;
  duration: number;
  earnedCoins?: number;
  donatedCoins?: number;
  treeType?: TreeType;
  onClose: () => void;
}

const treeLabels: Record<TreeType, string> = {
  seedling: 'Seedling',
  small: 'Small Tree',
  medium: 'Medium Tree',
  large: 'Large Tree',
  special: 'Special Tree',
};

export function SessionCompleteModal({
  open,
  success,
  duration,
  earnedCoins,
  donatedCoins,
  treeType,
  onClose,
}: SessionCompleteModalProps) {
  const router = useRouter();

  const handleGoHome = () => {
    onClose();
    router.push('/');
  };

  const handleGoForest = () => {
    onClose();
    router.push('/forest');
  };

  const handleStartNew = () => {
    onClose();
    router.push('/');
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className={success ? 'text-primary' : 'text-destructive'}>
            {success ? 'Congratulations!' : 'Session Ended'}
          </DialogTitle>
          <DialogDescription>
            {success
              ? `You stayed focused for ${duration} minutes!`
              : 'You gave up on your focus session.'}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 py-6">
          {success ? (
            <>
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <TreeDeciduous className="h-10 w-10 text-primary" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">
                  You planted a {treeType ? treeLabels[treeType] : 'Tree'}!
                </p>
                <div className="mt-2 flex items-center justify-center gap-2 text-[oklch(var(--coin-dark))]">
                  <Coins className="h-5 w-5" />
                  <span className="font-medium">+{earnedCoins} coins earned</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
                <Heart className="h-10 w-10 text-destructive" />
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold text-foreground">
                  {donatedCoins} coins donated to charity
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  At least your failed session helps a good cause!
                </p>
              </div>
            </>
          )}
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-col">
          {success ? (
            <>
              <Button onClick={handleGoForest} className="w-full gap-2">
                <TreeDeciduous className="h-4 w-4" />
                View Your Forest
              </Button>
              <Button variant="outline" onClick={handleStartNew} className="w-full gap-2">
                <RotateCcw className="h-4 w-4" />
                Start Another Session
              </Button>
            </>
          ) : (
            <>
              <Button onClick={handleStartNew} className="w-full gap-2">
                <RotateCcw className="h-4 w-4" />
                Try Again
              </Button>
              <Button variant="outline" onClick={handleGoHome} className="w-full gap-2">
                <Home className="h-4 w-4" />
                Go Home
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
