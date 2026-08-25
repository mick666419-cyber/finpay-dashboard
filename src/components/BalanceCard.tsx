import { ArrowUpRight, ArrowDownRight, Plus, CreditCard, TrendingUp } from "lucide-react";
import { formatCurrency } from "../lib/utils";

export function BalanceCard() {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 via-navy-700 to-brand-600 p-6 shadow-card sm:p-8 animate-fade-up">
      {/* Decorative glow blobs */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-gold-400/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]" />

      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-white/70">Total Balance</span>
            <span className="stat-pill bg-white/10 text-gold-300">
              <TrendingUp className="h-3 w-3" />
              +4.2% this month
            </span>
          </div>

          <div className="flex items-end gap-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {formatCurrency(24580.12)}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button className="btn-primary bg-white text-brand-600 hover:bg-gold-100 hover:text-navy-800">
              <ArrowUpRight className="h-4 w-4" />
              Send Money
            </button>
            <button className="btn-ghost-light">
              <ArrowDownRight className="h-4 w-4" />
              Request
            </button>
            <button className="btn-ghost-light">
              <Plus className="h-4 w-4" />
              Add Funds
            </button>
            <button className="btn-ghost-light">
              <CreditCard className="h-4 w-4" />
              Top Up Card
            </button>
          </div>
        </div>

        {/* Mini card visual */}
        <div className="relative w-full max-w-xs lg:w-80">
          <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-5 backdrop-blur-md shadow-glow">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-widest text-white/60">
                FinPay Black
              </span>
              <div className="h-7 w-9 rounded-md bg-gradient-to-br from-gold-300 to-gold-500 shadow-glow-gold" />
            </div>
            <div className="mt-6 flex flex-col gap-1">
              <span className="text-xs text-white/50">Card number</span>
              <span className="font-mono text-base tracking-wider text-white">
                •••• 4242
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-white/40">Holder</span>
                <span className="text-xs font-medium text-white">John Doe</span>
              </div>
              <span className="text-sm font-bold text-gold-300">VISA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
