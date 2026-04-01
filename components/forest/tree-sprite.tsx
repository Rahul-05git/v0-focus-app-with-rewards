'use client';

import { cn } from '@/lib/utils';
import { type TreeType, type Tree } from '@/lib/types';

interface TreeSpriteProps {
  tree: Tree;
  onClick?: () => void;
  className?: string;
}

const treeSizes: Record<TreeType, { height: string; width: string }> = {
  seedling: { height: 'h-8', width: 'w-6' },
  small: { height: 'h-12', width: 'w-10' },
  medium: { height: 'h-16', width: 'w-14' },
  large: { height: 'h-20', width: 'w-16' },
  special: { height: 'h-24', width: 'w-20' },
};

export function TreeSprite({ tree, onClick, className }: TreeSpriteProps) {
  const size = treeSizes[tree.type];

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-end transition-transform hover:scale-110',
        className
      )}
    >
      {tree.type === 'seedling' && (
        <div className="flex flex-col items-center">
          <div className="flex gap-0.5">
            <div className="h-3 w-2 rounded-full bg-[oklch(var(--forest-light))] -rotate-15" />
            <div className="h-3 w-2 rounded-full bg-[oklch(var(--forest))] rotate-15" />
          </div>
          <div className="h-4 w-0.5 bg-[oklch(var(--forest))]" />
        </div>
      )}

      {tree.type === 'small' && (
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="h-8 w-8 rounded-full bg-[oklch(var(--forest))]" />
            <div className="absolute -top-1 left-1/2 h-6 w-5 -translate-x-1/2 rounded-full bg-[oklch(var(--forest-light))]" />
          </div>
          <div className="h-4 w-1.5 bg-[oklch(var(--earth))]" />
        </div>
      )}

      {tree.type === 'medium' && (
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="h-10 w-12 rounded-full bg-[oklch(var(--forest))]" />
            <div className="absolute -top-1.5 left-1/2 h-8 w-9 -translate-x-1/2 rounded-full bg-[oklch(var(--forest-light))]" />
          </div>
          <div className="h-6 w-2 bg-[oklch(var(--earth))]" />
        </div>
      )}

      {tree.type === 'large' && (
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="h-14 w-14 rounded-full bg-[oklch(var(--forest))]" />
            <div className="absolute -top-2 left-1/2 h-10 w-11 -translate-x-1/2 rounded-full bg-[oklch(var(--forest-light))]" />
            <div className="absolute -left-1 top-3 h-6 w-6 rounded-full bg-[oklch(var(--forest))]" />
            <div className="absolute -right-1 top-3 h-6 w-6 rounded-full bg-[oklch(var(--forest-light))]" />
          </div>
          <div className="h-6 w-2.5 bg-[oklch(var(--earth))]" />
        </div>
      )}

      {tree.type === 'special' && (
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="h-16 w-16 rounded-full bg-[oklch(0.55_0.18_145)]" />
            <div className="absolute -top-2 left-1/2 h-12 w-13 -translate-x-1/2 rounded-full bg-[oklch(0.65_0.16_145)]" />
            <div className="absolute -left-2 top-2 h-8 w-8 rounded-full bg-[oklch(0.55_0.18_145)]" />
            <div className="absolute -right-2 top-2 h-8 w-8 rounded-full bg-[oklch(0.65_0.16_145)]" />
            {/* Cherry blossoms or fruits */}
            <div className="absolute top-1 left-2 h-2 w-2 rounded-full bg-pink-400" />
            <div className="absolute top-4 right-2 h-2 w-2 rounded-full bg-pink-400" />
            <div className="absolute top-2 left-6 h-2 w-2 rounded-full bg-pink-300" />
          </div>
          <div className="h-8 w-3 bg-[oklch(var(--earth))]" />
        </div>
      )}
    </button>
  );
}
