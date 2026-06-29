export type ChainName =
  | "Ethereum"
  | "Polygon"
  | "Arbitrum"
  | "Optimism"
  | "Casper"
  | "BSC";

export interface ChainPrice {
  chain: ChainName;
  asset: string;
  price: number;
  change24h: number; // percentage
  volume24h: number;
  trend: number[]; // sparkline points, 0-100 normalized
  lastUpdated: string; // ISO timestamp
}

export interface ArbitrageOpportunity {
  id: string;
  buyChain: ChainName;
  buyPrice: number;
  sellChain: ChainName;
  sellPrice: number;
  spreadPct: number;
  suggestedAmountUsd: number;
  estProfitUsd: number;
  estCostUsd: number;
  status: "detected" | "queued" | "executing" | "expired";
  detectedAt: string;
}

export type TradeStatus = "pending" | "executing" | "completed" | "failed";

export interface Trade {
  id: string;
  buyChain: ChainName;
  sellChain: ChainName;
  amountUsd: number;
  profitUsd: number;
  status: TradeStatus;
  progressPct: number; // 0-100
  txHash?: string;
  createdAt: string;
}

export interface DashboardStats {
  totalProfitUsd: number;
  totalProfitChangePct: number;
  activeOpportunities: number;
  opportunitiesChangePct: number;
  tradesExecutedToday: number;
  tradesChangePct: number;
  successRatePct: number;
  successRateChangePct: number;
  lastUpdated: string;
}

export interface ProfitPoint {
  time: string; // e.g. "14:00"
  profitUsd: number;
}
