'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './use-local-storage';
import { 
  UserProgress, 
  initialUserProgress, 
  calculateLevel, 
  calculateXPFromSession,
  ACHIEVEMENTS,
  Level
} from '@/lib/types';

export function useUserProgress() {
  const [progress, setProgress] = useLocalStorage<UserProgress>('focusbet-progress', initialUserProgress);

  const level = calculateLevel(progress.totalXP);

  const addXP = useCallback((xp: number) => {
    setProgress((prev) => ({
      ...prev,
      totalXP: prev.totalXP + xp,
    }));
  }, [setProgress]);

  const addSessionXP = useCallback((duration: number, completed: boolean) => {
    const xp = calculateXPFromSession(duration, completed);
    addXP(xp);
    return xp;
  }, [addXP]);

  const checkAchievements = useCallback((stats: {
    totalSessions: number;
    currentStreak: number;
    totalTrees: number;
    totalDonated: number;
    longestSessionMinutes: number;
  }) => {
    const newUnlocked: string[] = [];

    ACHIEVEMENTS.forEach((achievement) => {
      if (progress.unlockedAchievements.includes(achievement.id)) return;

      let unlocked = false;

      switch (achievement.id) {
        case 'first-focus':
        case 'focus-10':
        case 'focus-50':
        case 'focus-100':
          unlocked = stats.totalSessions >= achievement.requirement;
          break;
        case 'hour-session':
        case 'marathon':
          unlocked = stats.longestSessionMinutes >= achievement.requirement;
          break;
        case 'streak-3':
        case 'streak-7':
        case 'streak-30':
          unlocked = stats.currentStreak >= achievement.requirement;
          break;
        case 'first-tree':
        case 'trees-10':
        case 'trees-50':
          unlocked = stats.totalTrees >= achievement.requirement;
          break;
        case 'first-donation':
          unlocked = stats.totalDonated > 0;
          break;
        case 'donate-500':
          unlocked = stats.totalDonated >= achievement.requirement;
          break;
      }

      if (unlocked) {
        newUnlocked.push(achievement.id);
      }
    });

    if (newUnlocked.length > 0) {
      setProgress((prev) => ({
        ...prev,
        unlockedAchievements: [...prev.unlockedAchievements, ...newUnlocked],
      }));
    }

    return newUnlocked;
  }, [progress.unlockedAchievements, setProgress]);

  const claimAchievement = useCallback((achievementId: string): number => {
    if (progress.claimedAchievements.includes(achievementId)) return 0;
    if (!progress.unlockedAchievements.includes(achievementId)) return 0;

    const achievement = ACHIEVEMENTS.find((a) => a.id === achievementId);
    if (!achievement) return 0;

    setProgress((prev) => ({
      ...prev,
      claimedAchievements: [...prev.claimedAchievements, achievementId],
    }));

    return achievement.rewardCoins;
  }, [progress.claimedAchievements, progress.unlockedAchievements, setProgress]);

  const getUnclaimedAchievements = useCallback(() => {
    return progress.unlockedAchievements.filter(
      (id) => !progress.claimedAchievements.includes(id)
    );
  }, [progress.unlockedAchievements, progress.claimedAchievements]);

  return {
    progress,
    level,
    addXP,
    addSessionXP,
    checkAchievements,
    claimAchievement,
    getUnclaimedAchievements,
  };
}
