'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './use-local-storage';
import { initialState, type Sessions, type Session, type Tree } from '../types';

function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

function isConsecutiveDay(date1: Date, date2: Date): boolean {
  const oneDay = 24 * 60 * 60 * 1000;
  const diffDays = Math.round((date2.getTime() - date1.getTime()) / oneDay);
  return diffDays === 1;
}

export function useSessions() {
  const [sessions, setSessions] = useLocalStorage<Sessions>('focusbet-sessions', initialState.sessions);

  const addSession = useCallback((
    duration: number,
    stakeAmount: number,
    completed: boolean,
    earnedCoins: number,
    startedAt: string,
    treeEarned?: Tree
  ) => {
    const newSession: Session = {
      id: crypto.randomUUID(),
      duration,
      stakeAmount,
      completed,
      earnedCoins,
      startedAt,
      endedAt: new Date().toISOString(),
      treeEarned,
    };

    setSessions((prev) => {
      const today = new Date();
      const lastDate = prev.lastSessionDate ? new Date(prev.lastSessionDate) : null;
      
      let newStreak = prev.currentStreak;
      
      if (completed) {
        if (!lastDate) {
          newStreak = 1;
        } else if (isSameDay(lastDate, today)) {
          // Same day, keep streak
        } else if (isConsecutiveDay(lastDate, today)) {
          newStreak = prev.currentStreak + 1;
        } else {
          newStreak = 1;
        }
      }

      return {
        ...prev,
        history: [newSession, ...prev.history],
        currentStreak: completed ? newStreak : prev.currentStreak,
        totalFocusMinutes: completed ? prev.totalFocusMinutes + duration : prev.totalFocusMinutes,
        lastSessionDate: completed ? today.toISOString() : prev.lastSessionDate,
      };
    });

    return newSession;
  }, [setSessions]);

  const todaysSessions = sessions.history.filter((session) => {
    const sessionDate = new Date(session.endedAt);
    const today = new Date();
    return isSameDay(sessionDate, today);
  });

  const todaysFocusMinutes = todaysSessions
    .filter((s) => s.completed)
    .reduce((sum, s) => sum + s.duration, 0);

  return {
    sessions,
    history: sessions.history,
    addSession,
    currentStreak: sessions.currentStreak,
    totalFocusMinutes: sessions.totalFocusMinutes,
    todaysFocusMinutes,
    todaysSessions,
  };
}
