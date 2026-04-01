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
