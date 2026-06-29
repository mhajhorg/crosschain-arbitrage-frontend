"use client";

import { CheckCircle2, Loader2, XCircle, ExternalLink } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { useTrades } from "@/lib/hooks/useDashboardData";
import { formatUsd, timeAgo, cn } from "@/lib/utils";
import type { Trade } from "@/types";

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

export function TradeHistory() {
  const { data, loading } = useTrades();
  const totalProfit =
    data?.reduce((sum, t) => sum + (t.status === "completed" ? t.profitUsd : 0), 0) ?? 0;

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-bold text-white">
          Trade Execution History
        </h2>
        <p className="text-sm text-gray-400">
          {data ? `Last ${data.length} trades` : "Loading…"} · Total profit{" "}
          <span className="font-mono font-semibold text-profit">
            {formatUsd(totalProfit)}
          </span>
        </p>
      </div>

      <div className="space-y-3">
        {(loading && !data ? Array.from({ length: 3 }) : data ?? []).map(
          (trade: any, i) => (
            <GlassCard key={trade?.id ?? i} className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {trade && <StatusIcon status={trade.status} />}
                  <div>
                    <p className="font-mono text-sm text-gray-400">
                      {trade ? trade.id.slice(0, 10) : "Loading…"}
                    </p>
                    <p className="text-sm text-white">
                      {trade ? `${trade.buyChain} → ${trade.sellChain}` : ""}
                    </p>
                  </div>
                </div>

                {trade && (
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
                        STATUS_BADGE[trade.status as Trade["status"]]
                      )}
                    >
                      {trade.status}
                    </span>
                  </div>
                )}
              </div>

              {trade && (
                <>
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
                </>
              )}
            </GlassCard>
          )
        )}
      </div>
    </section>
  );
}
