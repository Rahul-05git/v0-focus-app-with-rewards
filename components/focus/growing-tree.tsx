'use client';

import { cn } from '@/lib/utils';

interface GrowingTreeProps {
  progress: number; // 0 to 1
  className?: string;
}

export function GrowingTree({ progress, className }: GrowingTreeProps) {
  // Tree grows based on progress
  const stage = progress < 0.25 ? 0 : progress < 0.5 ? 1 : progress < 0.75 ? 2 : 3;
  
  return (
    <div className={cn('relative flex items-end justify-center', className)}>
      {/* Ground */}
      <div className="absolute bottom-0 h-3 w-full rounded-full bg-[oklch(var(--earth-light))]" />
      
      {/* Tree container */}
      <div className="relative mb-3 transition-all duration-1000 ease-out">
        {/* Seed / Sprout */}
        {stage === 0 && (
          <div className="flex flex-col items-center animate-in fade-in duration-500">
            <div className="h-4 w-4 rounded-full bg-[oklch(var(--earth))]" />
            {progress > 0.1 && (
              <div 
                className="h-2 w-0.5 bg-[oklch(var(--forest-light))] animate-in slide-in-from-bottom duration-500"
                style={{ height: `${Math.min(progress * 40, 10)}px` }}
              />
            )}
          </div>
        )}
        
        {/* Small sprout */}
        {stage === 1 && (
          <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom duration-700">
            <div className="relative">
              {/* Leaves */}
              <div className="flex gap-1">
                <div className="h-4 w-3 rounded-full bg-[oklch(var(--forest-light))] -rotate-30" />
                <div className="h-4 w-3 rounded-full bg-[oklch(var(--forest))] rotate-30" />
              </div>
            </div>
            {/* Stem */}
            <div className="h-8 w-1 bg-[oklch(var(--forest))]" />
          </div>
        )}
        
        {/* Growing tree */}
        {stage === 2 && (
          <div className="flex flex-col items-center animate-in fade-in duration-700">
            {/* Canopy */}
            <div className="relative">
              <div className="h-16 w-20 rounded-full bg-[oklch(var(--forest))]" />
              <div className="absolute -top-2 left-1/2 h-12 w-14 -translate-x-1/2 rounded-full bg-[oklch(var(--forest-light))]" />
            </div>
            {/* Trunk */}
            <div className="h-12 w-3 rounded-b bg-[oklch(var(--earth))]" />
          </div>
        )}
        
        {/* Full tree */}
        {stage === 3 && (
          <div className="flex flex-col items-center animate-in fade-in zoom-in duration-700">
            {/* Large canopy */}
            <div className="relative">
              <div className="h-24 w-28 rounded-full bg-[oklch(var(--forest))]" />
              <div className="absolute -top-3 left-1/2 h-18 w-22 -translate-x-1/2 rounded-full bg-[oklch(var(--forest-light))]" />
              <div className="absolute -left-2 top-4 h-10 w-12 rounded-full bg-[oklch(var(--forest))]" />
              <div className="absolute -right-2 top-4 h-10 w-12 rounded-full bg-[oklch(var(--forest-light))]" />
            </div>
            {/* Thick trunk */}
            <div className="h-16 w-5 rounded-b bg-[oklch(var(--earth))]" />
          </div>
        )}
      </div>
    </div>
  );
}
