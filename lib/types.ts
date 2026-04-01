export type TreeType = 'seedling' | 'small' | 'medium' | 'large' | 'special';

export interface Tree {
  id: string;
  type: TreeType;
  earnedAt: string;
  sessionDuration: number;
  blockedApps?: string[];
}

// Apps that users can choose to avoid
export interface BlockedApp {
  id: string;
  name: string;
  icon: string;
  category: 'social' | 'entertainment' | 'gaming' | 'other';
}

export const AVAILABLE_APPS: BlockedApp[] = [
  { id: 'instagram', name: 'Instagram', icon: '📸', category: 'social' },
  { id: 'tiktok', name: 'TikTok', icon: '🎵', category: 'social' },
  { id: 'twitter', name: 'X (Twitter)', icon: '🐦', category: 'social' },
  { id: 'facebook', name: 'Facebook', icon: '👥', category: 'social' },
  { id: 'snapchat', name: 'Snapchat', icon: '👻', category: 'social' },
  { id: 'youtube', name: 'YouTube', icon: '▶️', category: 'entertainment' },
  { id: 'netflix', name: 'Netflix', icon: '🎬', category: 'entertainment' },
  { id: 'twitch', name: 'Twitch', icon: '🎮', category: 'entertainment' },
  { id: 'reddit', name: 'Reddit', icon: '🤖', category: 'social' },
  { id: 'discord', name: 'Discord', icon: '💬', category: 'social' },
  { id: 'whatsapp', name: 'WhatsApp', icon: '💚', category: 'social' },
  { id: 'telegram', name: 'Telegram', icon: '✈️', category: 'social' },
];

export interface Session {
  id: string;
  duration: number;
  stakeAmount: number;
  completed: boolean;
  earnedCoins: number;
  startedAt: string;
  endedAt: string;
  treeEarned?: Tree;
  blockedApps?: string[];
}

export interface Wallet {
  balance: number;
  totalEarned: number;
  totalDonated: number;
}

export interface Forest {
  trees: Tree[];
}

export interface Sessions {
  history: Session[];
  currentStreak: number;
  totalFocusMinutes: number;
  lastSessionDate: string | null;
}

export interface AppState {
  wallet: Wallet;
  forest: Forest;
  sessions: Sessions;
}

export const initialState: AppState = {
  wallet: {
    balance: 500,
    totalEarned: 0,
    totalDonated: 0,
  },
  forest: {
    trees: [],
  },
  sessions: {
    history: [],
    currentStreak: 0,
    totalFocusMinutes: 0,
    lastSessionDate: null,
  },
};

export function getTreeTypeForDuration(minutes: number): TreeType {
  if (minutes >= 120) return 'special';
  if (minutes >= 60) return 'large';
  if (minutes >= 45) return 'medium';
  if (minutes >= 25) return 'small';
  return 'seedling';
}

export function calculateEarnedCoins(duration: number, stakeAmount: number): number {
  const baseReward = 10;
  const durationBonus = Math.floor(duration / 15) * 5;
  const stakeBonus = Math.floor(stakeAmount * 0.2);
  return baseReward + durationBonus + stakeBonus;
}

// Level System
export type LevelTier = 'beginner' | 'apprentice' | 'focused' | 'pro' | 'master' | 'legend';

export interface Level {
  tier: LevelTier;
  level: number;
  xp: number;
  xpToNextLevel: number;
}

export const LEVEL_THRESHOLDS: { tier: LevelTier; name: string; minXP: number; color: string }[] = [
  { tier: 'beginner', name: 'Beginner', minXP: 0, color: 'oklch(0.65 0.10 200)' },
  { tier: 'apprentice', name: 'Apprentice', minXP: 500, color: 'oklch(0.60 0.15 145)' },
  { tier: 'focused', name: 'Focused', minXP: 1500, color: 'oklch(0.65 0.12 85)' },
  { tier: 'pro', name: 'Pro', minXP: 3500, color: 'oklch(0.55 0.20 280)' },
  { tier: 'master', name: 'Master', minXP: 7000, color: 'oklch(0.70 0.18 45)' },
  { tier: 'legend', name: 'Legend', minXP: 15000, color: 'oklch(0.75 0.15 60)' },
];

export function calculateLevel(totalXP: number): Level {
  let currentTier: LevelTier = 'beginner';
  let tierIndex = 0;
  
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (totalXP >= LEVEL_THRESHOLDS[i].minXP) {
      currentTier = LEVEL_THRESHOLDS[i].tier;
      tierIndex = i;
      break;
    }
  }
  
  const currentThreshold = LEVEL_THRESHOLDS[tierIndex].minXP;
  const nextThreshold = LEVEL_THRESHOLDS[tierIndex + 1]?.minXP || currentThreshold + 5000;
  const xpInTier = totalXP - currentThreshold;
  const xpPerLevel = (nextThreshold - currentThreshold) / 10;
  const levelInTier = Math.floor(xpInTier / xpPerLevel);
  const xpToNext = xpPerLevel - (xpInTier % xpPerLevel);
  
  return {
    tier: currentTier,
    level: tierIndex * 10 + levelInTier + 1,
    xp: totalXP,
    xpToNextLevel: Math.ceil(xpToNext),
  };
}

export function calculateXPFromSession(duration: number, completed: boolean): number {
  if (!completed) return 0;
  const baseXP = 10;
  const durationXP = Math.floor(duration / 5) * 5;
  return baseXP + durationXP;
}

// Achievement System
export type AchievementCategory = 'focus' | 'streak' | 'forest' | 'charity' | 'special';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  icon: string;
  requirement: number;
  rewardCoins: number;
}

export const ACHIEVEMENTS: Achievement[] = [
  // Focus achievements
  { id: 'first-focus', name: 'First Step', description: 'Complete your first focus session', category: 'focus', icon: 'Footprints', requirement: 1, rewardCoins: 50 },
  { id: 'focus-10', name: 'Getting Serious', description: 'Complete 10 focus sessions', category: 'focus', icon: 'Target', requirement: 10, rewardCoins: 100 },
  { id: 'focus-50', name: 'Focus Master', description: 'Complete 50 focus sessions', category: 'focus', icon: 'Trophy', requirement: 50, rewardCoins: 250 },
  { id: 'focus-100', name: 'Centurion', description: 'Complete 100 focus sessions', category: 'focus', icon: 'Crown', requirement: 100, rewardCoins: 500 },
  { id: 'hour-session', name: 'Hour Power', description: 'Complete a 60-minute session', category: 'focus', icon: 'Clock', requirement: 60, rewardCoins: 100 },
  { id: 'marathon', name: 'Marathon', description: 'Complete a 2-hour session', category: 'focus', icon: 'Timer', requirement: 120, rewardCoins: 300 },
  
  // Streak achievements
  { id: 'streak-3', name: 'On a Roll', description: 'Reach a 3-day streak', category: 'streak', icon: 'Flame', requirement: 3, rewardCoins: 75 },
  { id: 'streak-7', name: 'Week Warrior', description: 'Reach a 7-day streak', category: 'streak', icon: 'Zap', requirement: 7, rewardCoins: 150 },
  { id: 'streak-30', name: 'Monthly Master', description: 'Reach a 30-day streak', category: 'streak', icon: 'Star', requirement: 30, rewardCoins: 500 },
  
  // Forest achievements
  { id: 'first-tree', name: 'Green Thumb', description: 'Plant your first tree', category: 'forest', icon: 'Sprout', requirement: 1, rewardCoins: 25 },
  { id: 'trees-10', name: 'Small Grove', description: 'Plant 10 trees', category: 'forest', icon: 'TreeDeciduous', requirement: 10, rewardCoins: 100 },
  { id: 'trees-50', name: 'Forest Keeper', description: 'Plant 50 trees', category: 'forest', icon: 'Trees', requirement: 50, rewardCoins: 300 },
  
  // Charity achievements
  { id: 'first-donation', name: 'Generous Heart', description: 'Make your first charity donation (by failing)', category: 'charity', icon: 'Heart', requirement: 1, rewardCoins: 25 },
  { id: 'donate-500', name: 'Philanthropist', description: 'Donate 500 coins to charity', category: 'charity', icon: 'HeartHandshake', requirement: 500, rewardCoins: 100 },
];

export interface UserProgress {
  totalXP: number;
  unlockedAchievements: string[];
  claimedAchievements: string[];
}

export const initialUserProgress: UserProgress = {
  totalXP: 0,
  unlockedAchievements: [],
  claimedAchievements: [],
};
