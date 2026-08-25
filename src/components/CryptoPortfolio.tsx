import { Bitcoin, Coins, TrendingUp, TrendingDown } from "lucide-react";
import { cryptoAssets } from "../lib/data";
import { cn, formatCurrency } from "../lib/utils";

const SYMBOL_COLORS: Record<string, string> = {
  BTC: "from-amber-400 to-orange-500",
  ETH: "from-slate-400 to-slate-600",
  SOL: "from-brand-400 to-brand-600",
};

function Sparkline({ up }: { up: boolean }) {
  const path = up
    ? "M0 18 L10 14 L20 16 L30 9 L40 11 L50 5 L60 3"
    : "M0 4 L10 7 L20 5 L30 11 L40 9 L50 14 L60 17";
  return (
    <svg viewBox="0 0 60 20" className="h-8 w-20">
      <path
        d={path}
        fill="none"
        stroke={up ? "#10B981" : "#F43F5E"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CryptoPortfolio() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft card-hover">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-navy-700 text-white">
            <Coins className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-navy-800">Crypto Assets</h3>
            <p className="text-xs text-navy-400">Live portfolio</p>
          </div>
        </div>
        <span className="stat-pill bg-navy-50 text-navy-600">3 assets</span>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {cryptoAssets.map((c) => {
          const up = c.change >= 0;
          return (
            <div
              key={c.id}
              className="group flex items-center gap-3 rounded-xl border border-navy-50 p-3 transition-all duration-300 hover:border-brand-200 hover:bg-brand-50/40"
            >
              <div className={cn("grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white", SYMBOL_COLORS[c.symbol])}>
                {c.symbol === "BTC" ? <Bitcoin className="h-5 w-5" /> : c.symbol}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-navy-800">{c.name}</p>
                <p className="text-xs text-navy-400">{c.symbol}/USD</p>
              </div>
              <Sparkline up={up} />
              <div className="flex flex-col items-end">
                <p className="text-sm font-bold text-navy-800">{formatCurrency(c.price)}</p>
                <span className={cn("flex items-center gap-0.5 text-xs font-semibold", up ? "text-emerald-600" : "text-rose-600")}>
                  {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {up ? "+" : ""}{c.change}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
