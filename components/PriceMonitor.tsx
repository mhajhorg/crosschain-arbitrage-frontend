"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { usePrices } from "@/lib/hooks/useDashboardData";
import { formatPct } from "@/lib/utils";

function Sparkbar({ points }: { points: number[] }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const lastPct = ((points[points.length - 1] - min) / range) * 100;

  return (
    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
      <div
        className="h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all"
        style={{ width: `${Math.max(8, lastPct)}%` }}
      />
    </div>
  );
}

export function PriceMonitor() {
  const { data, loading } = usePrices();

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-white">
        USDT Prices Across Chains
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {(loading && !data ? Array.from({ length: 5 }) : data ?? []).map(
          (item: any, i) => {
            const positive = item ? item.change24h >= 0 : true;
            const TrendIcon = positive ? TrendingUp : TrendingDown;
            return (
              <GlassCard key={item?.chain ?? i} className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-white">
                      {item ? item.chain : "Loading…"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {item
                        ? `Vol $${(item.volume24h / 1_000_000).toFixed(1)}M`
                        : ""}
                    </p>
                  </div>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-pulse-slow rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                </div>

                <p className="mt-3 font-mono text-xl font-bold text-white">
                  {item ? `$${item.price.toFixed(4)}` : "—"}
                </p>

                {item && (
                  <div
                    className={`mt-1 flex items-center gap-1 text-xs ${
                      positive ? "text-profit" : "text-loss"
                    }`}
                  >
                    <TrendIcon className="h-3 w-3" />
                    {formatPct(item.change24h)}
                  </div>
                )}

                {item && <Sparkbar points={item.trend} />}
              </GlassCard>
            );
          }
        )}
      </div>
    </section>
  );
}
