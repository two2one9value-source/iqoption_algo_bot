import { create } from 'zustand';
import type { Interval, Kline } from '../services/binance';

export interface AppState {
  symbol: string;
  interval: Interval;
  klines: Kline[];
  isLoading: boolean;
  setSymbol: (s: string) => void;
  setInterval: (i: Interval) => void;
  setKlines: (k: Kline[]) => void;
  setLoading: (v: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  symbol: 'BTCUSDT',
  interval: '1m',
  klines: [],
  isLoading: false,
  setSymbol: (symbol) => set({ symbol }),
  setInterval: (interval) => set({ interval }),
  setKlines: (klines) => set({ klines }),
  setLoading: (isLoading) => set({ isLoading }),
}));
