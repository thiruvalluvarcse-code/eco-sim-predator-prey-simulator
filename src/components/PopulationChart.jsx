import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-slate-700/80 bg-[#081329]/95 p-3 shadow-xl backdrop-blur-md">
      <p className="mb-1.5 font-mono text-xs font-bold text-slate-200">
        Time t = {Number(label).toFixed(2)}
      </p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            {entry.name}:
          </span>
          <span className="font-mono font-bold text-white">
            {Number(entry.value).toFixed(2)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function PopulationChart({
  visibleData,
  fullData,
  showFullPrediction,
  onToggleFullPrediction,
  duration,
  equilibrium,
}) {
  const chartData = showFullPrediction ? fullData : visibleData;
  const currentTime =
    visibleData.length > 0 ? visibleData[visibleData.length - 1].time : 0;

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Population vs. Time</h3>
            <p className="text-xs text-slate-400">
              Rabbit (x) and Fox (y) populations computed via RK4
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl border border-slate-700/80 bg-slate-950/70 p-1 text-xs">
          <button
            type="button"
            onClick={() => onToggleFullPrediction(false)}
            className={`rounded-lg px-3 py-1.5 font-semibold transition ${
              !showFullPrediction
                ? 'bg-emerald-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Live Progress
          </button>
          <button
            type="button"
            onClick={() => onToggleFullPrediction(true)}
            className={`rounded-lg px-3 py-1.5 font-semibold transition ${
              showFullPrediction
                ? 'bg-sky-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Full Prediction
          </button>
        </div>
      </div>

      <div className="h-[310px] w-full sm:h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 18, left: 4, bottom: 18 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.14)" />
            <XAxis
              dataKey="time"
              type="number"
              domain={[0, duration]}
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              stroke="#475569"
              label={{
                value: 'Time (t)',
                position: 'insideBottom',
                offset: -10,
                fill: '#cbd5e1',
                fontSize: 12,
              }}
            />
            <YAxis
              tick={{ fill: '#94a3b8', fontSize: 11 }}
              stroke="#475569"
              width={52}
              label={{
                value: 'Population',
                angle: -90,
                position: 'insideLeft',
                fill: '#cbd5e1',
                fontSize: 12,
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={32}
              wrapperStyle={{ fontSize: '12px', color: '#e2e8f0' }}
            />
            {equilibrium.rabbitEquilibrium !== null && (
              <ReferenceLine
                y={equilibrium.rabbitEquilibrium}
                stroke="#10b981"
                strokeDasharray="4 4"
                strokeOpacity={0.35}
              />
            )}
            {equilibrium.foxEquilibrium !== null && (
              <ReferenceLine
                y={equilibrium.foxEquilibrium}
                stroke="#f97316"
                strokeDasharray="4 4"
                strokeOpacity={0.35}
              />
            )}
            {showFullPrediction && currentTime > 0 && currentTime < duration && (
              <ReferenceLine
                x={currentTime}
                stroke="#38bdf8"
                strokeDasharray="3 3"
                strokeWidth={1.5}
              />
            )}
            <Line
              type="monotone"
              dataKey="rabbits"
              name="Rabbits (Prey x)"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="foxes"
              name="Foxes (Predator y)"
              stroke="#f97316"
              strokeWidth={2.5}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
