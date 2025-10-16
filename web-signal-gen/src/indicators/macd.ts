export interface MACDResult { macd: number[]; signal: number[]; histogram: number[]; }

function ema(values: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const out: number[] = [];
  let prev: number | undefined;
  for (let i = 0; i < values.length; i++) {
    const price = values[i];
    if (prev === undefined) {
      const start = Math.max(0, i - period + 1);
      const win = values.slice(start, i + 1);
      prev = win.reduce((a, b) => a + b, 0) / win.length;
    } else {
      prev = price * k + prev * (1 - k);
    }
    out.push(prev);
  }
  return out;
}

export function calculateMACD(values: number[], fast = 12, slow = 26, signalPeriod = 9): MACDResult {
  const emaFast = ema(values, fast);
  const emaSlow = ema(values, slow);
  const macd = values.map((_, i) => emaFast[i] - emaSlow[i]);
  const signal = ema(macd, signalPeriod);
  const histogram = macd.map((v, i) => v - signal[i]);
  return { macd, signal, histogram };
}
