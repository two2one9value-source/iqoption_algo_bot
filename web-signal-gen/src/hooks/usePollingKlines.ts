import { useEffect, useRef } from 'react';
import { fetchKlines } from '../services/binance';
import type { Interval } from '../services/binance';
import { useAppStore } from '../store/useAppStore';

export function usePollingKlines(pollMs: number = 5000, limit: number = 200) {
  const symbol = useAppStore(s => s.symbol);
  const interval = useAppStore(s => s.interval);
  const setKlines = useAppStore(s => s.setKlines);
  const setLoading = useAppStore(s => s.setLoading);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const data = await fetchKlines(symbol, interval as Interval, limit);
        if (!cancelled) setKlines(data);
      } catch (e) {
        console.error('Failed to fetch klines', e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(load, pollMs);

    return () => {
      cancelled = true;
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [symbol, interval, pollMs, limit, setKlines, setLoading]);
}
