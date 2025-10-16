import { useEffect, useMemo, useRef } from 'react';
import { createChart, ColorType, CandlestickSeries } from 'lightweight-charts';
import type { IChartApi, ISeriesApi, CandlestickData, Time } from 'lightweight-charts';
import { useAppStore } from '../store/useAppStore';
import { generateSignals } from '../indicators/signals';

export function Chart() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);
  const klines = useAppStore(s => s.klines);

  const candles = useMemo(() => klines.map(k => ({
    time: k.closeTime,
    open: k.open,
    high: k.high,
    low: k.low,
    close: k.close,
  })), [klines]);
  const signals = useMemo(() => generateSignals(candles, {
    emaFast: 9,
    emaSlow: 21,
    rsiPeriod: 14,
    macdFast: 12,
    macdSlow: 26,
    macdSignal: 9,
  }), [candles]);

  useEffect(() => {
    if (!containerRef.current) return;
    if (!chartRef.current) {
      chartRef.current = createChart(containerRef.current, {
        autoSize: true,
        layout: { textColor: '#DDD', background: { type: ColorType.Solid, color: '#0e1116' } },
        grid: { vertLines: { color: '#222' }, horzLines: { color: '#222' } },
      });
      seriesRef.current = chartRef.current.addSeries(CandlestickSeries);
    }
    const chart = chartRef.current;
    const series = seriesRef.current!;
    const data: CandlestickData[] = klines.map(k => ({
      time: (k.closeTime / 1000) as Time,
      open: k.open,
      high: k.high,
      low: k.low,
      close: k.close,
    }));
    series.setData(data);
    // add markers for signals
    const markers = signals.map(s => ({
      time: (s.time / 1000) as Time,
      position: s.type === 'buy' ? 'belowBar' : 'aboveBar',
      color: s.type === 'buy' ? '#16a34a' : '#dc2626',
      shape: s.type === 'buy' ? 'arrowUp' : 'arrowDown',
      text: s.type.toUpperCase(),
    }));
    // @ts-ignore type mismatch in library
    series.setMarkers(markers);
    chart.timeScale().fitContent();
  }, [klines, signals]);

  return <div ref={containerRef} style={{ width: '100%', height: 420 }} />;
}
