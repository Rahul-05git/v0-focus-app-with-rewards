'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './use-local-storage';
import { initialState, type Wallet } from '../types';

export function useWallet() {
  const [wallet, setWallet] = useLocalStorage<Wallet>('focusbet-wallet', initialState.wallet);

  const addCoins = useCallback((amount: number) => {
    setWallet((prev) => ({
      ...prev,
      balance: prev.balance + amount,
      totalEarned: prev.totalEarned + amount,
    }));
  }, [setWallet]);

  const removeCoins = useCallback((amount: number) => {
    setWallet((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - amount),
    }));
  }, [setWallet]);

  const donateCoins = useCallback((amount: number) => {
    setWallet((prev) => ({
      ...prev,
      balance: Math.max(0, prev.balance - amount),
      totalDonated: prev.totalDonated + amount,
    }));
  }, [setWallet]);

  // Record a donation without removing from balance (used when stake was already deducted)
  const recordDonation = useCallback((amount: number) => {
    setWallet((prev) => ({
      ...prev,
      totalDonated: prev.totalDonated + amount,
    }));
  }, [setWallet]);

  const canAfford = useCallback((amount: number) => {
    return wallet.balance >= amount;
  }, [wallet.balance]);

  return {
    wallet,
    addCoins,
    removeCoins,
    donateCoins,
    recordDonation,
    canAfford,
  };
}
