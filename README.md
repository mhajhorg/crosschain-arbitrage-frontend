# CrossChainArbitrage — Frontend

Dark glass-morphism dashboard for the autonomous arbitrage agent. Built with
Next.js 15 (App Router), TypeScript, Tailwind, framer-motion, recharts.

## Setup

```bash
npm install
npm run dev
```

## Mock data

All data currently comes from `lib/api.ts`, controlled by `USE_MOCK = true`.
Every screen (stats, prices, opportunities, trades, profit chart) polls one
of the functions in that file every few seconds via the hooks in
`lib/hooks/useDashboardData.ts`.

## Backend handoff

When the real endpoints are ready:

1. Set `NEXT_PUBLIC_API_BASE_URL` in `.env.local`.
2. Flip `USE_MOCK` to `false` in `lib/api.ts`.
3. Implement these routes to match the shapes in `types/index.ts`:
   - `GET /api/prices` → `ChainPrice[]`
   - `GET /api/opportunities` → `ArbitrageOpportunity[]`
   - `POST /api/opportunities/:id/execute` → `{ tradeId: string }`
   - `GET /api/trades` → `Trade[]`
   - `GET /api/stats` → `DashboardStats`
   - `GET /api/stats/profit-series` → `ProfitPoint[]`

No component code needs to change — only `lib/api.ts`.

## Structure

```
app/page.tsx              dashboard layout
components/
  Header.tsx               nav + live indicator
  StatsGrid.tsx             4 stat cards
  OpportunitiesList.tsx     opportunity cards + execute action
  PriceMonitor.tsx          5 chain price cards
  TradeHistory.tsx          trade list + progress bars
  ProfitChart.tsx           24h profit area chart
lib/
  api.ts                    USE_MOCK toggle + fetchers
  hooks/useDashboardData.ts polling hooks
  utils.ts                  formatting helpers
types/index.ts              shared types
```
