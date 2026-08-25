import { TrendingUp, TrendingDown, Wallet, PiggyBank, LineChart } from "lucide-react";
import { stats } from "../lib/data";
import { cn, formatCurrency } from "../lib/utils";

const ICONS: Record<string, React.ElementType> = {
  income: TrendingUp,
  expenses: TrendingDown,
  investments: LineChart,
  savings: PiggyBank,
};

const ACCENT: Record<string, string> = {
  income: "from-emerald-400 to-emerald-600 text-white shadow-[0_8px_24px_-8px_rgba(16,185,129,0.5)]",
  expenses: "from-rose-400 to-rose-600 text-white shadow-[0_8px_24px_-8px_rgba(244,63,94,0.5)]",
  investments: "from-brand-400 to-brand-600 text-white shadow-glow",
  savings: "from-gold-300 to-gold-500 text-navy-800 shadow-glow-gold",
};

export function StatsGrid() {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 animate-fade-up" style={{ animationDelay: "60ms" }}>
      {stats.map((s) => {
        const Icon = ICONS[s.id] ?? Wallet;
        const up = s.trend === "up";
        return (
          <div
            key={s.id}
            className="group relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-5 shadow-soft card-hover"
          >
            <div className="flex items-start justify-between">
              <div className={cn("grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br", ACCENT[s.id])}>
                <Icon className="h-5 w-5" />
              </div>
              <span
                className={cn(
                  "stat-pill",
                  up ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                )}
              >
                {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {up ? "+" : "−"}{s.change}%
              </span>
            </div>
            <p className="mt-4 text-sm font-medium text-navy-400">{s.label}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-navy-800">
              {formatCurrency(s.value)}
            </p>
            <div className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-navy-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        );
      })}
    </section>
  );
}
