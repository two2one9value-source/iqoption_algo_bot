import { calculateEMA } from './ema';
import { calculateRSI } from './rsi';
import { calculateMACD } from './macd';

export interface Candle { time: number; open: number; high: number; low: number; close: number; }
export type SignalType = 'buy' | 'sell';
export interface Signal { type: SignalType; time: number; price: number; reason: string; }

export interface IndicatorSettings {
  emaFast: number;
  emaSlow: number;
  rsiPeriod: number;
  macdFast: number;
  macdSlow: number;
  macdSignal: number;
}

export function generateSignals(candles: Candle[], settings: IndicatorSettings): Signal[] {
  if (candles.length === 0) return [];
  const closes = candles.map(c => c.close);
  const emaFastArr = calculateEMA(closes, settings.emaFast);
  const emaSlowArr = calculateEMA(closes, settings.emaSlow);
  const rsiArr = calculateRSI(closes, settings.rsiPeriod);
  const macd = calculateMACD(closes, settings.macdFast, settings.macdSlow, settings.macdSignal);

  const signals: Signal[] = [];
  for (let i = 1; i < candles.length; i++) {
    const prevFast = emaFastArr[i - 1];
    const prevSlow = emaSlowArr[i - 1];
    const fast = emaFastArr[i];
    const slow = emaSlowArr[i];
    const rsi = rsiArr[i];
    const macdHist = macd.histogram[i];

    // Bullish cross with supportive RSI and MACD
    if (prevFast <= prevSlow && fast > slow && rsi < 70 && macdHist > 0) {
      signals.push({ type: 'buy', time: candles[i].time, price: candles[i].close, reason: 'EMA cross up + RSI<70 + MACD>' });
    }
    // Bearish cross with supportive RSI and MACD
    if (prevFast >= prevSlow && fast < slow && rsi > 30 && macdHist < 0) {
      signals.push({ type: 'sell', time: candles[i].time, price: candles[i].close, reason: 'EMA cross down + RSI>30 + MACD<' });
    }
  }
  return signals;
}
