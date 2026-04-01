'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './use-local-storage';
import { initialState, type Forest, type Tree, type TreeType, getTreeTypeForDuration } from '../types';

export function useForest() {
  const [forest, setForest] = useLocalStorage<Forest>('focusbet-forest', initialState.forest);

  const addTree = useCallback((sessionDuration: number): Tree => {
    const newTree: Tree = {
      id: crypto.randomUUID(),
      type: getTreeTypeForDuration(sessionDuration),
      earnedAt: new Date().toISOString(),
      sessionDuration,
    };

    setForest((prev) => ({
      ...prev,
      trees: [...prev.trees, newTree],
    }));

    return newTree;
  }, [setForest]);

  const getTreeCountByType = useCallback((type: TreeType) => {
    return forest.trees.filter((tree) => tree.type === type).length;
  }, [forest.trees]);

  const totalTrees = forest.trees.length;

  const treeStats = {
    seedling: getTreeCountByType('seedling'),
    small: getTreeCountByType('small'),
    medium: getTreeCountByType('medium'),
    large: getTreeCountByType('large'),
    special: getTreeCountByType('special'),
  };

  return {
    forest,
    trees: forest.trees,
    addTree,
    totalTrees,
    treeStats,
  };
}
