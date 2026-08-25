import { transactions } from "../lib/data";
import { cn, formatCurrency } from "../lib/utils";

const MERCHANT_ICON: Record<string, string> = {
  Netflix: "bg-rose-100 text-rose-600",
  Amazon: "bg-amber-100 text-amber-700",
  Uber: "bg-navy-100 text-navy-700",
  Apple: "bg-slate-100 text-slate-700",
  Salary: "bg-emerald-100 text-emerald-600",
  Coffee: "bg-orange-100 text-orange-700",
};

export function TransactionsTable() {
  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-5 shadow-soft card-hover">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-navy-800">Recent Transactions</h3>
          <p className="text-xs text-navy-400">Latest activity on your account</p>
        </div>
        <button className="text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700">
          View all
        </button>
      </div>

      {/* Desktop table */}
      <div className="mt-4 hidden overflow-hidden md:block">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-navy-100 text-[11px] uppercase tracking-wider text-navy-300">
              <th className="pb-3 font-semibold">Merchant</th>
              <th className="pb-3 font-semibold">Category</th>
              <th className="pb-3 font-semibold">Date</th>
              <th className="pb-3 text-right font-semibold">Amount</th>
              <th className="pb-3 text-right font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => {
              const positive = t.amount > 0;
              return (
                <tr
                  key={t.id}
                  className="group border-b border-navy-50 transition-colors last:border-0 hover:bg-navy-50/60"
                >
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className={cn("grid h-9 w-9 place-items-center rounded-xl text-xs font-bold", MERCHANT_ICON[t.merchant])}>
                        {t.merchant.slice(0, 2)}
                      </div>
                      <span className="text-sm font-semibold text-navy-800">{t.merchant}</span>
                    </div>
                  </td>
                  <td className="py-3.5 text-sm text-navy-500">{t.category}</td>
                  <td className="py-3.5 text-sm text-navy-500">{t.date}</td>
                  <td className={cn("py-3.5 text-right text-sm font-semibold", positive ? "text-emerald-600" : "text-navy-800")}>
                    {positive ? "+" : ""}{formatCurrency(t.amount)}
                  </td>
                  <td className="py-3.5 text-right">
                    <span
                      className={cn(
                        "stat-pill",
                        t.status === "Completed"
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-amber-50 text-amber-600"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", t.status === "Completed" ? "bg-emerald-500" : "bg-amber-500")} />
                      {t.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="mt-4 flex flex-col gap-2 md:hidden">
        {transactions.map((t) => {
          const positive = t.amount > 0;
          return (
            <div key={t.id} className="flex items-center gap-3 rounded-xl border border-navy-50 p-3">
              <div className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl text-xs font-bold", MERCHANT_ICON[t.merchant])}>
                {t.merchant.slice(0, 2)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-navy-800">{t.merchant}</p>
                <p className="text-xs text-navy-400">{t.category} · {t.date}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className={cn("text-sm font-semibold", positive ? "text-emerald-600" : "text-navy-800")}>
                  {positive ? "+" : ""}{formatCurrency(t.amount)}
                </span>
                <span
                  className={cn(
                    "stat-pill text-[10px]",
                    t.status === "Completed"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-amber-50 text-amber-600"
                  )}
                >
                  {t.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
