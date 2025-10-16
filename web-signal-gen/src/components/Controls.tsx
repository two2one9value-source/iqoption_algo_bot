import { useAppStore } from '../store/useAppStore';
import type { Interval } from '../services/binance';

const intervals: Interval[] = ['1m','3m','5m','15m','30m','1h','2h','4h','6h','8h','12h','1d','3d','1w','1M'];

export function Controls() {
  const symbol = useAppStore(s => s.symbol);
  const interval = useAppStore(s => s.interval);
  const setSymbol = useAppStore(s => s.setSymbol);
  const setInterval = useAppStore(s => s.setInterval);

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <input value={symbol} onChange={e => setSymbol(e.target.value.toUpperCase())} placeholder="Symbol e.g. BTCUSDT" />
      <select value={interval} onChange={e => setInterval(e.target.value as Interval)}>
        {intervals.map(i => <option key={i} value={i}>{i}</option>)}
      </select>
    </div>
  );
}
