import { useState } from "react";
import { spendingMonths, spendingData, incomeExpense } from "../lib/data";
import { formatCurrency } from "../lib/utils";

export function SpendingChart() {
  const [hover, setHover] = useState<number | null>(null);
  const data = spendingData;
  const labels = spendingMonths;
  const max = Math.max(...data) * 1.1;
  const min = Math.min(...data) * 0.85;

  const W = 100;
  const H = 100;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * W;
    const y = H - ((v - min) / (max - min)) * H;
    return [x, y];
  });
  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
  const areaPath = `${linePath} L ${W} ${H} L 0 ${H} Z`;

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft card-hover">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-navy-800">Spending Analytics</h3>
          <p className="text-xs text-navy-400">Last 6 months</p>
        </div>
        <span className="stat-pill bg-brand-50 text-brand-600">+18.4%</span>
      </div>

      <div className="relative mt-4">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-44 w-full sm:h-52">
          <defs>
            <linearGradient id="spendArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6C5CE7" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#6C5CE7" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="spendLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#6C5CE7" />
              <stop offset="100%" stopColor="#927EF6" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((g) => (
            <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#E6E8EE" strokeWidth="0.3" />
          ))}

          <path d={areaPath} fill="url(#spendArea)" />
          <path d={linePath} fill="none" stroke="url(#spendLine)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

          {pts.map((p, i) => (
            <g key={i}>
              <rect
                x={p[0] - 6}
                y={0}
                width={12}
                height={H}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              />
              <circle
                cx={p[0]}
                cy={p[1]}
                r={hover === i ? 1.6 : 1}
                fill="#fff"
                stroke="#6C5CE7"
                strokeWidth="0.7"
              />
            </g>
          ))}
        </svg>

        {hover !== null && (
          <div
            className="chart-tooltip"
            style={{ left: `${(hover / (data.length - 1)) * 100}%` }}
          >
            {formatCurrency(data[hover])}
          </div>
        )}
      </div>

      <div className="mt-3 flex justify-between text-[11px] font-medium text-navy-300">
        {labels.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}

export function IncomeExpenseChart() {
  const [hover, setHover] = useState<number | null>(null);
  const { months, income, expense } = incomeExpense;
  const max = Math.max(...income, ...expense) * 1.15;

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft card-hover">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-navy-800">Income vs Expense</h3>
          <p className="text-xs text-navy-400">Monthly comparison</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-navy-500">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-500" /> Income
          </span>
          <span className="flex items-center gap-1.5 text-navy-500">
            <span className="h-2.5 w-2.5 rounded-full bg-navy-300" /> Expense
          </span>
        </div>
      </div>

      <div className="relative mt-4 flex h-44 items-end justify-between gap-2 sm:h-52">
        {months.map((m, i) => (
          <div
            key={m}
            className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            {hover === i && (
              <div className="chart-tooltip whitespace-nowrap">
                <span className="text-brand-300">In {formatCurrency(income[i], { decimals: 0 })}</span>
                <span className="mx-1 text-white/40">·</span>
                <span className="text-navy-200">Out {formatCurrency(expense[i], { decimals: 0 })}</span>
              </div>
            )}
            <div className="flex h-full w-full max-w-[26px] items-end gap-1">
              <div
                className="flex-1 rounded-t-md bg-gradient-to-t from-brand-600 to-brand-400 transition-all duration-300 group-hover:from-brand-700"
                style={{ height: `${(income[i] / max) * 100}%` }}
              />
              <div
                className="flex-1 rounded-t-md bg-gradient-to-t from-navy-400 to-navy-200 transition-all duration-300"
                style={{ height: `${(expense[i] / max) * 100}%` }}
              />
            </div>
            <span className="text-[11px] font-medium text-navy-300">{m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
