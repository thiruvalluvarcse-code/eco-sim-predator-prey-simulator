import React from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ZAxis,
  Legend,
} from 'recharts';
import { Orbit } from 'lucide-react';

function PhaseTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0]?.payload;
  if (!point) return null;

  return (
    <div className="rounded-xl border border-slate-700/80 bg-[#081329]/95 p-3 shadow-xl backdrop-blur-md">
      <p className="mb-1 text-xs font-bold text-sky-300">
        {point.label || `State at t = ${Number(point.time ?? 0).toFixed(2)}`}
      </p>
      <p className="font-mono text-xs text-emerald-300">
        Rabbits (x): {Number(point.rabbits).toFixed(2)}
      </p>
      <p className="font-mono text-xs text-orange-300">
        Foxes (y): {Number(point.foxes).toFixed(2)}
      </p>
    </div>
  );
}

export function PhaseSpaceChart({
  fullData,
  visibleData,
  currentPoint,
  equilibrium,
}) {
  const equilibriumPoint =
    equilibrium.rabbitEquilibrium !== null && equilibrium.foxEquilibrium !== null
      ? [
          {
            rabbits: equilibrium.rabbitEquilibrium,
            foxes: equilibrium.foxEquilibrium,
            label: 'Equilibrium (x*, y*)',
          },
        ]
      : [];

  const activePoint = currentPoint
    ? [
        {
          rabbits: currentPoint.rabbits,
          foxes: currentPoint.foxes,
          time: currentPoint.time,
          label: `Current State (t = ${currentPoint.time.toFixed(1)})`,
        },
      ]
    : [];

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
            <Orbit className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Phase-Space Plot (y vs. x)</h3>
            <p className="text-xs text-slate-400">
              Predator population against prey population trajectory
            </p>
          </div>
        </div>
      </div>

      <div className="h-[310px] w-full sm:h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 18, left: 4, bottom: 18 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.14)" />
            <XAxis
              type="number"
              dataKey="rabbits"
              name="Rabbits"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              stroke="#475569"
              domain={['auto', 'auto']}
              label={{
                value: 'Rabbit Population (x)',
                position: 'insideBottom',
                offset: -10,
                fill: '#10b981',
                fontSize: 12,
              }}
            />
            <YAxis
              type="number"
              dataKey="foxes"
              name="Foxes"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              stroke="#475569"
              width={52}
              domain={['auto', 'auto']}
              label={{
                value: 'Fox Population (y)',
                angle: -90,
                position: 'insideLeft',
                fill: '#f97316',
                fontSize: 12,
              }}
            />
            <ZAxis range={[60, 120]} />
            <Tooltip content={<PhaseTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            <Legend
              verticalAlign="top"
              height={32}
              wrapperStyle={{ fontSize: '12px', color: '#e2e8f0' }}
            />

            {/* Full predicted closed trajectory */}
            <Scatter
              name="Full Trajectory"
              data={fullData}
              fill="#38bdf8"
              line={{ stroke: 'rgba(56, 189, 248, 0.35)', strokeWidth: 2, strokeDasharray: '4 4' }}
              shape={() => null}
              isAnimationActive={false}
            />

            {/* Active traced trajectory up to current simulation time */}
            <Scatter
              name="Traced Path"
              data={visibleData}
              fill="#38bdf8"
              line={{ stroke: '#38bdf8', strokeWidth: 2.5 }}
              shape={() => null}
              isAnimationActive={false}
            />

            {/* Equilibrium point (x*, y*) */}
            {equilibriumPoint.length > 0 && (
              <Scatter
                name="Equilibrium (x*, y*)"
                data={equilibriumPoint}
                fill="#facc15"
                shape="diamond"
                isAnimationActive={false}
              />
            )}

            {/* Current simulation state */}
            {activePoint.length > 0 && (
              <Scatter
                name="Current Point"
                data={activePoint}
                fill="#10b981"
                shape="circle"
                isAnimationActive={false}
              />
            )}
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 rounded-xl border border-slate-800/80 bg-slate-950/50 p-3 text-xs leading-relaxed text-slate-300">
        <strong className="font-semibold text-sky-300">Why closed loops appear:</strong> In the
        ideal Lotka–Volterra model without carrying capacity or external damping, the system
        conserves the quantity <span className="font-mono text-slate-200">V(x, y) = δx − γ ln(x) + βy − α ln(y)</span>.
        As a result, trajectories orbit the coexistence equilibrium <span className="font-mono text-amber-300">(x*, y*)</span> in
        periodic closed loops rather than spiraling inward or outward.
      </p>
    </div>
  );
}
