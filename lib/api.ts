import type {
  ChainPrice,
  ArbitrageOpportunity,
  Trade,
  DashboardStats,
  ProfitPoint,
  ChainName,
} from "@/types";

// Flip this to false once the backend endpoints below are live.
export const USE_MOCK = true;

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

const CHAINS: ChainName[] = ["Ethereum", "Polygon", "Arbitrum", "Optimism", "BSC"];

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function sparkline(points = 20, base = 1) {
  const arr: number[] = [];
  let v = base;
  for (let i = 0; i < points; i++) {
    v += rand(-0.0006, 0.0006);
    arr.push(v);
  }
  return arr;
}

// ---------- Mock generators ----------

function mockPrices(): ChainPrice[] {
  return CHAINS.map((chain) => {
    const price = 1 + rand(-0.0015, 0.0015);
    return {
      chain,
      asset: "USDT",
      price,
      change24h: rand(-0.08, 0.08),
      volume24h: rand(2_000_000, 45_000_000),
      trend: sparkline(20, price),
      lastUpdated: new Date().toISOString(),
    };
  });
}

function mockOpportunities(): ArbitrageOpportunity[] {
  return Array.from({ length: 5 }).map((_, i) => {
    const buyChain = CHAINS[i % CHAINS.length];
    const sellChain = CHAINS[(i + 2) % CHAINS.length];
    const buyPrice = 1 - rand(0.0001, 0.0009);
    const sellPrice = 1 + rand(0.0001, 0.0009);
    const amount = [5000, 10000, 15000, 20000, 25000][i];
    const spreadPct = ((sellPrice - buyPrice) / buyPrice) * 100;
    const cost = rand(8, 22);
    const profit = amount * (spreadPct / 100) - cost;
    return {
      id: `opp-${i}-${Date.now()}`,
      buyChain,
      buyPrice,
      sellChain,
      sellPrice,
      spreadPct,
      suggestedAmountUsd: amount,
      estProfitUsd: profit,
      estCostUsd: cost,
      status: (["detected", "queued", "executing"] as const)[i % 3],
      detectedAt: new Date(Date.now() - i * 45_000).toISOString(),
    };
  });
}

function mockTrades(): Trade[] {
  const statuses: Trade["status"][] = ["completed", "completed", "executing"];
  return statuses.map((status, i) => {
    const buyChain = CHAINS[i % CHAINS.length];
    const sellChain = CHAINS[(i + 1) % CHAINS.length];
    return {
      id: `trade-${i}-${Date.now()}`,
      buyChain,
      sellChain,
      amountUsd: [10000, 15000, 8000][i],
      profitUsd: [212.4, 161.15, 65.0][i],
      status,
      progressPct: status === "completed" ? 100 : 62,
      txHash: status === "completed" ? `0x${Math.random().toString(16).slice(2, 10)}...` : undefined,
      createdAt: new Date(Date.now() - i * 1000 * 60 * 7).toISOString(),
    };
  });
}

function mockStats(): DashboardStats {
  return {
    totalProfitUsd: 6482.33,
    totalProfitChangePct: 12.4,
    activeOpportunities: 5,
    opportunitiesChangePct: 8.1,
    tradesExecutedToday: 142,
    tradesChangePct: 4.6,
    successRatePct: 97.2,
    successRateChangePct: 0.8,
    lastUpdated: new Date().toISOString(),
  };
}

function mockProfitSeries(): ProfitPoint[] {
  const points: ProfitPoint[] = [];
  let cumulative = 0;
  for (let h = 0; h < 24; h++) {
    cumulative += rand(50, 320);
    points.push({
      time: `${h.toString().padStart(2, "0")}:00`,
      profitUsd: Math.round(cumulative),
    });
  }
  return points;
}

// ---------- Public API (used by hooks) ----------
// Each function either returns mock data or calls the real backend endpoint.
// Backend teammate: implement these REST routes and flip USE_MOCK to false.

export async function fetchPrices(): Promise<ChainPrice[]> {
  if (USE_MOCK) return mockPrices();
  const res = await fetch(`${API_BASE}/api/prices`);
  if (!res.ok) throw new Error("Failed to fetch prices");
  return res.json();
}

export async function fetchOpportunities(): Promise<ArbitrageOpportunity[]> {
  if (USE_MOCK) return mockOpportunities();
  const res = await fetch(`${API_BASE}/api/opportunities`);
  if (!res.ok) throw new Error("Failed to fetch opportunities");
  return res.json();
}

export async function fetchTrades(): Promise<Trade[]> {
  if (USE_MOCK) return mockTrades();
  const res = await fetch(`${API_BASE}/api/trades`);
  if (!res.ok) throw new Error("Failed to fetch trades");
  return res.json();
}

export async function fetchStats(): Promise<DashboardStats> {
  if (USE_MOCK) return mockStats();
  const res = await fetch(`${API_BASE}/api/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

export async function fetchProfitSeries(): Promise<ProfitPoint[]> {
  if (USE_MOCK) return mockProfitSeries();
  const res = await fetch(`${API_BASE}/api/stats/profit-series`);
  if (!res.ok) throw new Error("Failed to fetch profit series");
  return res.json();
}

export async function executeOpportunity(id: string): Promise<{ tradeId: string }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 600));
    return { tradeId: `trade-${id}` };
  }
  const res = await fetch(`${API_BASE}/api/opportunities/${id}/execute`, {
    method: "POST",
  });
  if (!res.ok) throw new Error("Failed to execute opportunity");
  return res.json();
}
