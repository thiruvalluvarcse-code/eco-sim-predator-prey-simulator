import React, { useState } from 'react';
import { Menu, X, Activity, FlaskConical, BookOpen, Info } from 'lucide-react';
import { EcoLogo } from './EcoLogo';

const NAV_ITEMS = [
  { href: '#home', label: 'Overview', icon: null },
  { href: '#simulation', label: 'Simulation', icon: Activity },
  { href: '#experiments', label: 'Experiment Lab', icon: FlaskConical },
  { href: '#learning', label: 'Learn Model', icon: BookOpen },
  { href: '#about', label: 'About', icon: Info },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#060d1f]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3 group focus:outline-none">
          <EcoLogo size={38} className="transition-transform duration-300 group-hover:scale-105" />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-white">ECO-SIM</span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                RK4 Engine
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Predator &amp; Prey Dynamics Simulator</p>
          </div>
        </a>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-emerald-300"
              >
                {Icon && <Icon className="h-4 w-4 text-slate-400" />}
                {item.label}
              </a>
            );
          })}
          <a
            href="#simulation"
            className="ml-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            Launch Lab
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 p-2 text-slate-300 hover:text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#071026] px-4 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/80 hover:text-emerald-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
