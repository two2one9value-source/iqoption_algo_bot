export function calculateEMA(values: number[], period: number): number[] {
  if (period <= 0) throw new Error('EMA period must be > 0');
  const k = 2 / (period + 1);
  const ema: number[] = [];
  let prevEMA: number | undefined;
  for (let i = 0; i < values.length; i++) {
    const price = values[i];
    if (prevEMA === undefined) {
      // seed with SMA of first period
      const start = Math.max(0, i - period + 1);
      const window = values.slice(start, i + 1);
      const sma = window.reduce((a, b) => a + b, 0) / window.length;
      prevEMA = sma;
    } else {
      prevEMA = price * k + prevEMA * (1 - k);
    }
    ema.push(prevEMA);
  }
  return ema;
}
