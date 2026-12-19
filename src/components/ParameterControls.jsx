import React from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PARAM_METADATA } from '../simulation/lotkaVolterra';

const ACCENT_MAP = {
  emerald: {
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    slider: '',
    input: 'focus:border-emerald-500',
  },
  orange: {
    badge: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
    slider: 'slider-orange',
    input: 'focus:border-orange-500',
  },
  amber: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    slider: 'slider-amber',
    input: 'focus:border-amber-500',
  },
  sky: {
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    slider: 'slider-sky',
    input: 'focus:border-sky-500',
  },
  slate: {
    badge: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
    slider: 'slider-slate',
    input: 'focus:border-sky-400',
  },
};

export function ParameterControls({ params, onChangeParam, onRestoreDefaults }) {
  const handleNumericChange = (meta, rawVal) => {
    if (rawVal === '') return;
    const parsed = Number(rawVal);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.min(meta.max, Math.max(meta.min, parsed));
    onChangeParam(meta.key, clamped);
  };

  return (
    <aside className="glass-card rounded-2xl p-5 sm:p-6" aria-label="Model Parameter Controls">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Parameter Controls</h3>
            <p className="text-xs text-slate-400">Adjust coefficients &amp; initial state</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestoreDefaults}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restore Default Values
        </button>
      </div>

      <div className="mt-5 space-y-5">
        {PARAM_METADATA.map((meta) => {
          const styles = ACCENT_MAP[meta.accent] ?? ACCENT_MAP.slate;
          const value = params[meta.key];
          const sliderId = `slider-${meta.key}`;
          const inputId = `input-${meta.key}`;

          return (
            <div key={meta.key} className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor={sliderId} className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <span
                    className={`inline-flex min-w-[26px] items-center justify-center rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-bold ${styles.badge}`}
                  >
                    {meta.symbol}
                  </span>
                  <span>{meta.label}</span>
                </label>

                <div className="flex items-center gap-1.5">
                  <input
                    id={inputId}
                    type="number"
                    min={meta.min}
                    max={meta.max}
                    step={meta.step}
                    value={value}
                    onChange={(e) => handleNumericChange(meta, e.target.value)}
                    aria-label={`${meta.label} numeric input`}
                    className={`w-20 rounded-lg border border-slate-700/80 bg-slate-950/80 px-2 py-1 text-right font-mono text-xs font-semibold text-white outline-none transition ${styles.input}`}
                  />
                </div>
              </div>

              <input
                id={sliderId}
                type="range"
                min={meta.min}
                max={meta.max}
                step={meta.step}
                value={value}
                onChange={(e) => onChangeParam(meta.key, Number(e.target.value))}
                className={`eco-slider w-full ${styles.slider}`}
              />

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="truncate pr-2">{meta.description}</span>
                <span className="shrink-0 font-mono text-[10px] text-slate-500">
                  {meta.min}–{meta.max}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-sky-500/20 bg-sky-500/5 p-3.5 text-xs leading-relaxed text-slate-300">
        <strong className="font-semibold text-sky-300">Idealized Model Notice:</strong> Changing any
        parameter immediately recalculates the RK4 trajectory, graphs, and theoretical equilibrium.
      </div>
    </aside>
  );
}
