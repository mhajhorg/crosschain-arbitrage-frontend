import { Header } from "@/components/Header";
import { StatsGrid } from "@/components/StatsGrid";
import { OpportunitiesList } from "@/components/OpportunitiesList";
import { PriceMonitor } from "@/components/PriceMonitor";
import { TradeHistory } from "@/components/TradeHistory";
import { ProfitChart } from "@/components/ProfitChart";

export default function DashboardPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <div className="mx-auto max-w-7xl space-y-10 px-6 py-8">
        <StatsGrid />
        <OpportunitiesList />
        <PriceMonitor />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ProfitChart />
          <TradeHistory />
        </div>
      </div>
    </main>
  );
}
