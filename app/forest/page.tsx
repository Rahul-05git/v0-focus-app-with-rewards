'use client';

import { ForestGarden } from '@/components/forest/forest-garden';
import { ForestStats } from '@/components/forest/forest-stats';
import { useForest } from '@/lib/hooks/use-forest';
import { TreeDeciduous } from 'lucide-react';

export default function ForestPage() {
  const { trees, totalTrees, treeStats } = useForest();

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
          <TreeDeciduous className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">Your Forest</h1>
          <p className="text-sm text-muted-foreground">
            Every tree represents a successful focus session
          </p>
        </div>
      </div>

      {/* Stats */}
      <ForestStats totalTrees={totalTrees} treeStats={treeStats} />

      {/* Forest Garden */}
      <ForestGarden trees={trees} />

      {/* Legend */}
      {trees.length > 0 && (
        <div className="rounded-lg bg-muted/50 p-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">Tree Types</p>
          <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-5">
            <div className="flex items-center gap-2">
              <div className="h-3 w-2 rounded-full bg-[oklch(var(--forest-light))]" />
              <span className="text-muted-foreground">Seedling (5-15m)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 w-4 rounded-full bg-[oklch(var(--forest))]" />
              <span className="text-muted-foreground">Small (25-44m)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded-full bg-[oklch(var(--forest))]" />
              <span className="text-muted-foreground">Medium (45-59m)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-[oklch(var(--forest))]" />
              <span className="text-muted-foreground">Large (60-119m)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-[oklch(0.55_0.18_145)]" />
              <span className="text-muted-foreground">Special (120m+)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
