import { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { generateSignals, type IndicatorSettings } from '../indicators/signals';

const defaultSettings: IndicatorSettings = {
  emaFast: 9,
  emaSlow: 21,
  rsiPeriod: 14,
  macdFast: 12,
  macdSlow: 26,
  macdSignal: 9,
};

export function SignalLog() {
  const klines = useAppStore(s => s.klines);

  const candles = useMemo(() => klines.map(k => ({
    time: k.closeTime,
    open: k.open,
    high: k.high,
    low: k.low,
    close: k.close,
  })), [klines]);

  const signals = useMemo(() => generateSignals(candles, defaultSettings), [candles]);

  return (
    <div style={{ maxHeight: 200, overflow: 'auto', border: '1px solid #333', padding: 8 }}>
      <strong>Signals ({signals.length})</strong>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {signals.slice(-50).reverse().map((s, idx) => (
          <li key={idx} style={{ color: s.type === 'buy' ? '#4ade80' : '#f87171' }}>
            {new Date(s.time).toLocaleString()} - {s.type.toUpperCase()} @ {s.price.toFixed(2)} ({s.reason})
          </li>
        ))}
      </ul>
    </div>
  );
}
