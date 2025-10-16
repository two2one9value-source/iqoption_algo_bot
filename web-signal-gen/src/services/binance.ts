import axios from 'axios';

export type Interval =
  | '1m'
  | '3m'
  | '5m'
  | '15m'
  | '30m'
  | '1h'
  | '2h'
  | '4h'
  | '6h'
  | '8h'
  | '12h'
  | '1d'
  | '3d'
  | '1w'
  | '1M';

export interface Kline {
  openTime: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  closeTime: number;
}

export async function fetchKlines(
  symbol: string,
  interval: Interval,
  limit: number = 500
): Promise<Kline[]> {
  const url = `/api/binance/api/v3/klines`;
  const params = { symbol, interval, limit } as const;
  const { data } = await axios.get(url, { params });
  return (data as any[]).map((k) => ({
    openTime: k[0],
    open: parseFloat(k[1]),
    high: parseFloat(k[2]),
    low: parseFloat(k[3]),
    close: parseFloat(k[4]),
    volume: parseFloat(k[5]),
    closeTime: k[6],
  }));
}

export async function fetchLatestKline(
  symbol: string,
  interval: Interval
): Promise<Kline | null> {
  const klines = await fetchKlines(symbol, interval, 2);
  return klines.length ? klines[klines.length - 1] : null;
}
