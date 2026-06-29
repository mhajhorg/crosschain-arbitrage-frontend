"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/ui/GlassCard";
import { useTrades } from "@/lib/hooks/useDashboardData";
import { formatUsd, timeAgo, cn } from "@/lib/utils";
import { CheckCircle2, Loader2, XCircle, ExternalLink } from "lucide-react";
import type { Trade } from "@/types";

const FILTERS = ["all", "completed", "executing", "failed"] as const;

const STATUS_BADGE: Record<Trade["status"], string> = {
  completed: "bg-green-500/15 text-green-400 border-green-500/30",
  executing: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
  failed: "bg-red-500/15 text-red-400 border-red-500/30",
};

function StatusIcon({ status }: { status: Trade["status"] }) {
  if (status === "completed")
    return <CheckCircle2 className="h-5 w-5 text-green-400" />;
  if (status === "failed") return <XCircle className="h-5 w-5 text-red-400" />;
  return <Loader2 className="h-5 w-5 animate-spin text-blue-400" />;
}

export default function TradesPage() {
  const { data, loading } = useTrades();
  const [filter, setFilter] = useState<typeof FILTERS[number]>("all");

  const filtered = useMemo(() => {
    if (!data) return [];
    if (filter === "all") return data;
    return data.filter((t) => t.status === filter);
  }, [data, filter]);

  const totalProfit =
    data?.reduce((sum, t) => sum + (t.status === "completed" ? t.profitUsd : 0), 0) ?? 0;

  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-7xl space-y-6 px-6 py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-3xl font-bold text-white">All Trades</h1>
          <p className="text-sm text-gray-400">
            Total realized profit{" "}
            <span className="font-mono font-semibold text-profit">
              {formatUsd(totalProfit)}
            </span>
          </p>
        </div>

        <div className="flex gap-1 rounded-xl glass p-1 w-fit">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-lg px-4 py-1.5 text-sm font-medium capitalize transition-colors",
                filter === f
                  ? "gradient-btn text-white"
                  : "text-gray-400 hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {loading && !data
            ? Array.from({ length: 4 }).map((_, i) => (
                <GlassCard key={i} className="h-20 animate-pulse" />
              ))
            : null}

          {data && filtered.length === 0 && (
            <GlassCard className="p-8 text-center text-gray-400">
              No trades match this filter.
            </GlassCard>
          )}

          {filtered.map((trade) => (
            <GlassCard key={trade.id} className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <StatusIcon status={trade.status} />
                  <div>
                    <p className="font-mono text-sm text-gray-400">
                      {trade.id.slice(0, 14)}
                    </p>
                    <p className="text-sm text-white">
                      {trade.buyChain} → {trade.sellChain} ·{" "}
                      <span className="text-gray-400">
                        {formatUsd(trade.amountUsd, 0)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-profit">
                    {formatUsd(trade.profitUsd)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {timeAgo(trade.createdAt)}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-xs capitalize",
                      STATUS_BADGE[trade.status]
                    )}
                  >
                    {trade.status}
                  </span>
                </div>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
                  style={{ width: `${trade.progressPct}%` }}
                />
              </div>

              {trade.txHash && (
                <a
                  href="#"
                  className="mt-2 inline-flex items-center gap-1 text-xs text-purple-300 hover:text-purple-200"
                >
                  View TX <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </main>
  );
}
