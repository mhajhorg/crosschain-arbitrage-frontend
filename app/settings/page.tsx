"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { GlassCard } from "@/components/ui/GlassCard";
import { Save } from "lucide-react";

const ALL_CHAINS = ["Ethereum", "Polygon", "Arbitrum", "Optimism", "BSC"] as const;

export default function SettingsPage() {
  const [minSpread, setMinSpread] = useState(0.05);
  const [maxTradeUsd, setMaxTradeUsd] = useState(20000);
  const [profitShare, setProfitShare] = useState(10);
  const [enabledChains, setEnabledChains] = useState<string[]>([...ALL_CHAINS]);
  const [autoExecute, setAutoExecute] = useState(true);
  const [saved, setSaved] = useState(false);

  function toggleChain(chain: string) {
    setEnabledChains((prev) =>
      prev.includes(chain) ? prev.filter((c) => c !== chain) : [...prev, chain]
    );
  }

  function handleSave() {
    // TODO: POST to /api/settings once backend is ready
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-3xl space-y-6 px-6 py-8">
        <h1 className="text-3xl font-bold text-white">Agent Settings</h1>

        <GlassCard className="p-6 space-y-5">
          <p className="text-sm font-semibold text-gray-300">Execution rules</p>

          <div>
            <label className="mb-1 block text-sm text-gray-400">
              Minimum spread to act on
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0.01}
                max={0.5}
                step={0.01}
                value={minSpread}
                onChange={(e) => setMinSpread(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
              <span className="w-16 text-right font-mono text-white">
                {minSpread.toFixed(2)}%
              </span>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">
              Max trade size (USD)
            </label>
            <input
              type="number"
              value={maxTradeUsd}
              onChange={(e) => setMaxTradeUsd(Number(e.target.value))}
              className="w-full rounded-lg glass px-3 py-2 font-mono text-white outline-none focus:border-purple-500/50"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-gray-400">
              Profit share to platform (%)
            </label>
            <input
              type="number"
              value={profitShare}
              onChange={(e) => setProfitShare(Number(e.target.value))}
              className="w-full rounded-lg glass px-3 py-2 font-mono text-white outline-none focus:border-purple-500/50"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg glass px-3 py-3">
            <div>
              <p className="text-sm text-white">Auto-execute opportunities</p>
              <p className="text-xs text-gray-500">
                When off, opportunities queue for manual approval
              </p>
            </div>
            <button
              onClick={() => setAutoExecute((v) => !v)}
              className={`h-6 w-11 rounded-full transition-colors ${
                autoExecute ? "gradient-btn" : "bg-white/10"
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                  autoExecute ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        </GlassCard>

        <GlassCard className="p-6 space-y-4">
          <p className="text-sm font-semibold text-gray-300">Active chains</p>
          <div className="flex flex-wrap gap-2">
            {ALL_CHAINS.map((chain) => {
              const active = enabledChains.includes(chain);
              return (
                <button
                  key={chain}
                  onClick={() => toggleChain(chain)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                    active
                      ? "border-purple-500/40 bg-purple-500/15 text-purple-300"
                      : "border-white/10 text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {chain}
                </button>
              );
            })}
          </div>
        </GlassCard>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-lg gradient-btn px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
        >
          <Save className="h-4 w-4" />
          {saved ? "Saved" : "Save changes"}
        </button>
      </div>
    </main>
  );
}
