import { Header } from "./components/Header";
import { BalanceCard } from "./components/BalanceCard";
import { StatsGrid } from "./components/StatsGrid";
import { SpendingChart, IncomeExpenseChart } from "./components/Charts";
import { TransactionsTable } from "./components/TransactionsTable";
import { CryptoPortfolio } from "./components/CryptoPortfolio";

function App() {
  return (
    <div className="min-h-screen bg-surface">
      <Header />

      <main className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <BalanceCard />
        <StatsGrid />

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <SpendingChart />
          <IncomeExpenseChart />
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <TransactionsTable />
          </div>
          <CryptoPortfolio />
        </section>

        <footer className="mt-2 border-t border-navy-100 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-navy-400">
              © 2026 FinPay. All rights reserved. Built for demonstration.
            </p>
            <div className="flex items-center gap-4 text-xs text-navy-400">
              <span className="transition-colors hover:text-navy-700 cursor-pointer">Privacy</span>
              <span className="transition-colors hover:text-navy-700 cursor-pointer">Terms</span>
              <span className="transition-colors hover:text-navy-700 cursor-pointer">Support</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
