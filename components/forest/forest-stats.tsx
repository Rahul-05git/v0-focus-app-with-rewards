'use client';

import { Card } from '@/components/ui/card';
import { type TreeType } from '@/lib/types';

interface ForestStatsProps {
  totalTrees: number;
  treeStats: Record<TreeType, number>;
}

const treeLabels: Record<TreeType, string> = {
  seedling: 'Seedlings',
  small: 'Small',
  medium: 'Medium',
  large: 'Large',
  special: 'Special',
};

export function ForestStats({ totalTrees, treeStats }: ForestStatsProps) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-3xl font-bold text-foreground">{totalTrees}</p>
          <p className="text-sm text-muted-foreground">Total Trees</p>
        </div>
        
        <div className="flex gap-3">
          {(Object.keys(treeStats) as TreeType[]).map((type) => (
            treeStats[type] > 0 && (
              <div key={type} className="text-center">
                <p className="text-lg font-semibold text-foreground">{treeStats[type]}</p>
                <p className="text-xs text-muted-foreground">{treeLabels[type]}</p>
              </div>
            )
          ))}
        </div>
      </div>
    </Card>
  );
}
