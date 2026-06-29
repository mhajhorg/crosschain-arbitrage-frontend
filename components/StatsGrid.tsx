"use client";

import { TrendingUp, Activity, BarChart3, Zap } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { useStats } from "@/lib/hooks/useDashboardData";
import { formatUsd, formatPct, timeAgo } from "@/lib/utils";

const ICONS = [TrendingUp, Activity, BarChart3, Zap];

export function StatsGrid() {
  const { data, loading } = useStats();

  const cards = data
    ? [
        {
          label: "Total Profit",
          value: formatUsd(data.totalProfitUsd),
          change: data.totalProfitChangePct,
        },
        {
          label: "Active Opportunities",
          value: String(data.activeOpportunities),
          change: data.opportunitiesChangePct,
        },
        {
          label: "Trades Today",
          value: String(data.tradesExecutedToday),
          change: data.tradesChangePct,
        },
        {
          label: "Success Rate",
          value: `${data.successRatePct.toFixed(1)}%`,
          change: data.successRateChangePct,
        },
      ]
    : [];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {(loading ? Array.from({ length: 4 }) : cards).map((card: any, i) => {
        const Icon = ICONS[i];
        const positive = card ? card.change >= 0 : true;
        return (
          <GlassCard key={i} className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-400">
                  {card ? card.label : "Loading…"}
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-white">
                  {card ? card.value : "—"}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-btn shrink-0">
                <Icon className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm">
              {card && (
                <>
                  <span className={positive ? "text-profit" : "text-loss"}>
                    {formatPct(card.change)}
                  </span>
                  <span className="text-gray-500">
                    {timeAgo(data!.lastUpdated)}
                  </span>
                </>
              )}
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
