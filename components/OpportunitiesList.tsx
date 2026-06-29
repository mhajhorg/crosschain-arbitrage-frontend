"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { ToastStack, type ToastMessage } from "@/components/ui/ToastStack";
import { useOpportunities } from "@/lib/hooks/useDashboardData";
import { executeOpportunity } from "@/lib/api";
import { formatUsd, timeAgo, cn } from "@/lib/utils";
import type { ArbitrageOpportunity } from "@/types";

const STATUS_STYLES: Record<ArbitrageOpportunity["status"], string> = {
  detected: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  queued: "bg-yellow-500/15 text-yellow-300 border-yellow-500/30",
  executing: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  expired: "bg-gray-500/15 text-gray-400 border-gray-500/30",
};

export function OpportunitiesList() {
  const { data, loading, refetch } = useOpportunities();
  const [executingId, setExecutingId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  function pushToast(toast: Omit<ToastMessage, "id">) {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  async function handleExecute(opp: ArbitrageOpportunity) {
    setExecutingId(opp.id);
    try {
      await executeOpportunity(opp.id);
      pushToast({
        type: "success",
        text: `Trade submitted: ${opp.buyChain} → ${opp.sellChain} (est. ${formatUsd(
          opp.estProfitUsd
        )})`,
      });
      await refetch();
    } catch (e) {
      pushToast({
        type: "error",
        text: "Execution failed. Please try again.",
      });
    } finally {
      setExecutingId(null);
    }
  }

  return (
    <section>
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-2xl font-bold text-white">
          Available Opportunities
        </h2>
        <p className="text-sm text-gray-400">
          {data ? `${data.length} arbitrage opportunities detected` : "Scanning…"}
        </p>
      </div>

      <div className="space-y-3">
        {loading && !data
          ? Array.from({ length: 3 }).map((_, i) => (
              <GlassCard key={i} className="h-24 animate-pulse" />
            ))
          : null}

        <AnimatePresence>
          {data?.map((opp) => (
            <motion.div
              key={opp.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <GlassCard className="border-l-4 !border-l-green-500 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-xs text-gray-400">Buy</p>
                      <p className="font-semibold text-white">{opp.buyChain}</p>
                      <p className="font-mono text-sm text-yellow-400">
                        ${opp.buyPrice.toFixed(4)}
                      </p>
                    </div>

                    <ArrowRight className="h-5 w-5 animate-arrow-pulse text-purple-400" />

                    <div>
                      <p className="text-xs text-gray-400">Sell</p>
                      <p className="font-semibold text-white">{opp.sellChain}</p>
                      <p className="font-mono text-sm text-green-400">
                        ${opp.sellPrice.toFixed(4)}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-green-500/15 px-3 py-1 text-sm font-semibold text-green-400">
                    +{opp.spreadPct.toFixed(3)}% spread
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-3">
                  <div className="flex flex-wrap items-center gap-4 text-sm">
                    <span className="text-gray-400">
                      Amount{" "}
                      <span className="font-mono text-white">
                        {formatUsd(opp.suggestedAmountUsd, 0)}
                      </span>
                    </span>
                    <span className="text-gray-400">
                      Est. Profit{" "}
                      <span className="font-mono font-bold text-profit">
                        {formatUsd(opp.estProfitUsd)}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-xs capitalize",
                        STATUS_STYLES[opp.status]
                      )}
                    >
                      {opp.status}
                    </span>
                    <span className="text-xs text-gray-500">
                      {timeAgo(opp.detectedAt)}
                    </span>
                  </div>

                  <button
                    onClick={() => handleExecute(opp)}
                    disabled={executingId === opp.id}
                    className="flex items-center gap-2 rounded-lg gradient-btn px-5 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {executingId === opp.id && (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    )}
                    Execute
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <ToastStack toasts={toasts} />
    </section>
  );
}
