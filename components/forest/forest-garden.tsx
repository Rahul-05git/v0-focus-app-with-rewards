'use client';

import { useState } from 'react';
import { TreeSprite } from './tree-sprite';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { type Tree, type TreeType } from '@/lib/types';
import { Clock, Calendar } from 'lucide-react';

interface ForestGardenProps {
  trees: Tree[];
}

const treeLabels: Record<TreeType, string> = {
  seedling: 'Seedling',
  small: 'Small Tree',
  medium: 'Medium Tree',
  large: 'Large Tree',
  special: 'Special Tree',
};

export function ForestGarden({ trees }: ForestGardenProps) {
  const [selectedTree, setSelectedTree] = useState<Tree | null>(null);

  if (trees.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted p-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-8 w-8 text-muted-foreground"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 22c-4 0-8-2-8-8 0-4 4-8 4-12 2 2 4 2 4 2s2 0 4-2c0 4 4 8 4 12 0 6-4 8-8 8z" />
            <path d="M12 22V10" />
          </svg>
        </div>
        <div>
          <p className="text-lg font-medium text-foreground">Your forest is empty</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Complete focus sessions to plant trees
          </p>
        </div>
      </div>
    );
  }

  // Sort trees by date (newest first) and reverse for visual layout
  const sortedTrees = [...trees].sort(
    (a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime()
  );

  return (
    <>
      {/* Forest ground */}
      <div className="relative rounded-2xl bg-gradient-to-b from-[oklch(var(--forest-light)/0.1)] to-[oklch(var(--earth-light)/0.3)] p-4 pb-8">
        {/* Ground texture */}
        <div className="absolute bottom-0 left-0 right-0 h-6 rounded-b-2xl bg-[oklch(var(--earth-light)/0.5)]" />
        
        {/* Tree grid */}
        <div className="grid grid-cols-4 gap-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
          {sortedTrees.map((tree) => (
            <div
              key={tree.id}
              className="flex items-end justify-center"
              style={{ minHeight: '80px' }}
            >
              <TreeSprite tree={tree} onClick={() => setSelectedTree(tree)} />
            </div>
          ))}
        </div>
      </div>

      {/* Tree detail modal */}
      <Dialog open={!!selectedTree} onOpenChange={() => setSelectedTree(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>
              {selectedTree && treeLabels[selectedTree.type]}
            </DialogTitle>
            <DialogDescription>Tree details</DialogDescription>
          </DialogHeader>

          {selectedTree && (
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="flex h-24 w-24 items-center justify-center">
                <TreeSprite tree={selectedTree} className="scale-150" />
              </div>

              <div className="w-full space-y-3">
                <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
                  <Clock className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {selectedTree.sessionDuration} minutes
                    </p>
                    <p className="text-xs text-muted-foreground">Focus duration</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {new Date(selectedTree.earnedAt).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="text-xs text-muted-foreground">Date planted</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
