import React from 'react';
import { Crosshair, Info } from 'lucide-react';

export function EquilibriumPanel({ equilibrium, params, currentPoint }) {
  const { rabbitEquilibrium, foxEquilibrium } = equilibrium;
  const dxdt = currentPoint?.dxdt ?? 0;
  const dydt = currentPoint?.dydt ?? 0;

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300">
            <Crosshair className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Model Equilibrium Analysis</h3>
            <p className="text-xs text-slate-400">
              Theoretical nontrivial coexistence steady state (dx/dt = 0, dy/dt = 0)
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
          <p className="text-xs font-medium text-emerald-300">Rabbit Equilibrium (x*)</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-white">
            {rabbitEquilibrium !== null ? rabbitEquilibrium.toFixed(2) : 'N/A'}
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            x* = γ / δ = {params.gamma} / {params.delta}
          </p>
        </div>

        <div className="rounded-xl border border-orange-500/25 bg-orange-500/5 p-4">
          <p className="text-xs font-medium text-orange-300">Fox Equilibrium (y*)</p>
          <p className="mt-1 font-mono text-2xl font-extrabold text-white">
            {foxEquilibrium !== null ? foxEquilibrium.toFixed(2) : 'N/A'}
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            y* = α / β = {params.alpha} / {params.beta}
          </p>
        </div>

        <div className="rounded-xl border border-slate-700/70 bg-slate-900/60 p-4">
          <p className="text-xs font-medium text-slate-300">Current Rabbit Rate (dx/dt)</p>
          <p
            className={`mt-1 font-mono text-xl font-bold ${
              dxdt > 0 ? 'text-emerald-300' : dxdt < 0 ? 'text-rose-300' : 'text-slate-200'
            }`}
          >
            {dxdt >= 0 ? `+${dxdt.toFixed(3)}` : dxdt.toFixed(3)}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {Math.abs(dxdt) < 0.01 ? 'Near zero rate of change' : dxdt > 0 ? 'Prey growing' : 'Prey declining'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-700/70 bg-slate-900/60 p-4">
          <p className="text-xs font-medium text-slate-300">Current Fox Rate (dy/dt)</p>
          <p
            className={`mt-1 font-mono text-xl font-bold ${
              dydt > 0 ? 'text-orange-300' : dydt < 0 ? 'text-sky-300' : 'text-slate-200'
            }`}
          >
            {dydt >= 0 ? `+${dydt.toFixed(3)}` : dydt.toFixed(3)}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {Math.abs(dydt) < 0.01 ? 'Near zero rate of change' : dydt > 0 ? 'Predator growing' : 'Predator declining'}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5 text-xs leading-relaxed text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
        <p>
          <strong className="font-semibold text-white">What Equilibrium Means:</strong> The coexistence
          equilibrium <span className="font-mono text-amber-300">(x*, y*)</span> is a theoretical
          condition where both population derivatives equal zero (<span className="font-mono">dx/dt = 0</span> and{' '}
          <span className="font-mono">dy/dt = 0</span>). If the ecosystem starts exactly at{' '}
          <span className="font-mono">x₀ = x*</span> and <span className="font-mono">y₀ = y*</span>,
          both populations remain constant forever in the ideal model. A second trivial equilibrium
          exists at <span className="font-mono">(0, 0)</span> (extinction).
        </p>
      </div>
    </div>
  );
}
