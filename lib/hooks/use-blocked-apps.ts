'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './use-local-storage';

interface BlockedAppsSettings {
  selectedApps: string[];
  appStats: Record<string, {
    totalSessions: number;
    successfulSessions: number;
    totalMinutes: number;
  }>;
}

const initialSettings: BlockedAppsSettings = {
  selectedApps: ['instagram', 'tiktok', 'twitter'],
  appStats: {},
};

export function useBlockedApps() {
  const [settings, setSettings] = useLocalStorage<BlockedAppsSettings>(
    'focusBet-blockedApps',
    initialSettings
  );

  const toggleApp = useCallback((appId: string) => {
    setSettings((prev) => {
      const isSelected = prev.selectedApps.includes(appId);
      return {
        ...prev,
        selectedApps: isSelected
          ? prev.selectedApps.filter((id) => id !== appId)
          : [...prev.selectedApps, appId],
      };
    });
  }, [setSettings]);

  const recordSession = useCallback((appIds: string[], duration: number, success: boolean) => {
    setSettings((prev) => {
      const newStats = { ...prev.appStats };
      appIds.forEach((appId) => {
        const existing = newStats[appId] || { totalSessions: 0, successfulSessions: 0, totalMinutes: 0 };
        newStats[appId] = {
          totalSessions: existing.totalSessions + 1,
          successfulSessions: existing.successfulSessions + (success ? 1 : 0),
          totalMinutes: existing.totalMinutes + (success ? duration : 0),
        };
      });
      return { ...prev, appStats: newStats };
    });
  }, [setSettings]);

  const getAppSuccessRate = useCallback((appId: string) => {
    const stats = settings.appStats[appId];
    if (!stats || stats.totalSessions === 0) return null;
    return Math.round((stats.successfulSessions / stats.totalSessions) * 100);
  }, [settings.appStats]);

  return {
    selectedApps: settings.selectedApps,
    appStats: settings.appStats,
    toggleApp,
    recordSession,
    getAppSuccessRate,
  };
}
