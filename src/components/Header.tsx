import { useState } from "react";
import { Menu, X, Bell } from "lucide-react";
import { cn } from "../lib/utils";

const NAV = ["Dashboard", "Wallet", "Analytics", "Cards", "Settings"];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Dashboard");

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-navy-800 to-brand-500 shadow-soft">
            <span className="text-base font-extrabold text-gold-400">F</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-navy-800">
            Fin<span className="text-brand-500">Pay</span>
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={cn(
                "relative rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200",
                active === item
                  ? "text-brand-600"
                  : "text-navy-400 hover:text-navy-800"
              )}
            >
              {item}
              {active === item && (
                <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-brand-500" />
              )}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            className="relative grid h-10 w-10 place-items-center rounded-xl text-navy-500 transition-all hover:bg-navy-50 hover:text-navy-800"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-gold-400 ring-2 ring-white" />
          </button>

          <div className="hidden items-center gap-2.5 rounded-2xl border border-navy-100 bg-white py-1.5 pl-1.5 pr-3 shadow-soft sm:flex">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-navy-700 text-sm font-bold text-white">
              JD
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-navy-800">John Doe</p>
              <p className="text-[11px] text-navy-300">Premium</p>
            </div>
          </div>

          {/* Mobile toggle */}
          <button
            className="grid h-10 w-10 place-items-center rounded-xl text-navy-700 transition-all hover:bg-navy-50 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-navy-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setActive(item);
                  setOpen(false);
                }}
                className={cn(
                  "rounded-xl px-4 py-3 text-left text-sm font-medium transition-all",
                  active === item
                    ? "bg-brand-50 text-brand-600"
                    : "text-navy-500 hover:bg-navy-50"
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-navy-100 bg-white p-3">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-navy-700 text-sm font-bold text-white">
              JD
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-navy-800">John Doe</p>
              <p className="text-[11px] text-navy-300">Premium member</p>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
