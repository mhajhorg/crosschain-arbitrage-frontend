"use client";

import { useEffect, useState, useCallback } from "react";
import {
  fetchPrices,
  fetchOpportunities,
  fetchTrades,
  fetchStats,
  fetchProfitSeries,
} from "@/lib/api";
import type {
  ChainPrice,
  ArbitrageOpportunity,
  Trade,
  DashboardStats,
  ProfitPoint,
} from "@/types";

function usePolling<T>(fetcher: () => Promise<T>, intervalMs: number) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const result = await fetcher();
      setData(result);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, intervalMs);
    return () => clearInterval(id);
  }, [load, intervalMs]);

  return { data, loading, error, refetch: load };
}

export function usePrices(intervalMs = 4000) {
  return usePolling<ChainPrice[]>(fetchPrices, intervalMs);
}

export function useOpportunities(intervalMs = 5000) {
  return usePolling<ArbitrageOpportunity[]>(fetchOpportunities, intervalMs);
}

export function useTrades(intervalMs = 6000) {
  return usePolling<Trade[]>(fetchTrades, intervalMs);
}

export function useStats(intervalMs = 8000) {
  return usePolling<DashboardStats>(fetchStats, intervalMs);
}

export function useProfitSeries(intervalMs = 30000) {
  return usePolling<ProfitPoint[]>(fetchProfitSeries, intervalMs);
}
