import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { FlaskConical, PlayCircle, RotateCcw, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { EXPERIMENT_SCENARIOS, buildScenarioResult } from '../simulation/scenarios';
import { runLotkaVolterraSimulation } from '../simulation/lotkaVolterra';

function ComparisonTooltip({ active, payload, label }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-slate-700/80 bg-[#081329]/95 p-3 shadow-xl backdrop-blur-md">
      <p className="mb-1 font-mono text-xs font-bold text-slate-200">
        Time t = {Number(label).toFixed(1)}
      </p>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 text-xs">
          <span style={{ color: entry.color }}>{entry.name}:</span>
          <span className="font-mono font-bold text-white">{Number(entry.value).toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}

export function ExperimentLab({ onLoadScenario }) {
  const [runVersion, setRunVersion] = useState(0);
  const [selectedId, setSelectedId] = useState(EXPERIMENT_SCENARIOS[1].id);
  const [compareWithDefault, setCompareWithDefault] = useState(true);

  const computedExperiments = useMemo(() => {
    // Re-runs deterministic RK4 simulations when user resets/reruns experiments
    const baseline = runLotkaVolterraSimulation(EXPERIMENT_SCENARIOS[0].params);
    return EXPERIMENT_SCENARIOS.map((scenario) => buildScenarioResult(scenario, baseline));
  }, [runVersion]);

  const baselineExp = computedExperiments[0];
  const activeExp =
    computedExperiments.find((item) => item.id === selectedId) ?? computedExperiments[0];

  const mergedChartData = useMemo(() => {
    const activeData = activeExp.result.data;
    const baseData = baselineExp.result.data;
    return activeData.map((pt, idx) => ({
      time: pt.time,
      rabbits: pt.rabbits,
      foxes: pt.foxes,
      baseRabbits: baseData[idx]?.rabbits ?? null,
      baseFoxes: baseData[idx]?.foxes ?? null,
    }));
  }, [activeExp, baselineExp]);

  const handleRerunAll = () => {
    setRunVersion((v) => v + 1);
  };

  return (
    <section id="experiments" className="border-b border-slate-800/80 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-sky-400">
              Controlled Parameter Studies
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Experiment Lab
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              Compare five predefined biological scenarios computed directly with the RK4 solver and
              inspect how changing one parameter shifts equilibrium and cycle dynamics.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRerunAll}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-sky-500/50 hover:text-sky-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset &amp; Rerun Experiments
          </button>
        </div>

        {/* Scenario Selector Tabs */}
        <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {computedExperiments.map((exp) => {
            const isSelected = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                className={`rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-emerald-500/60 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
                    : 'border-slate-800 bg-slate-900/55 hover:border-slate-700 hover:bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                      isSelected
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {exp.code}
                  </span>
                  {isSelected && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                </div>
                <p className="mt-2.5 text-sm font-bold text-white">{exp.title}</p>
                <p className="mt-1 text-xs text-slate-400">{exp.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Experiment Details + Comparison Graph */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="glass-card rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-300">
                  <FlaskConical className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {activeExp.code}: {activeExp.title}
                  </h3>
                  <p className="text-xs text-slate-400">{activeExp.subtitle}</p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-300">{activeExp.hypothesis}</p>

            {/* Parameter Table */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                { label: 'α (Birth)', val: activeExp.params.alpha, key: 'alpha' },
                { label: 'β (Predation)', val: activeExp.params.beta, key: 'beta' },
                { label: 'γ (Fox Death)', val: activeExp.params.gamma, key: 'gamma' },
                { label: 'δ (Growth)', val: activeExp.params.delta, key: 'delta' },
                { label: 'x₀ (Rabbits)', val: activeExp.params.initialRabbits, key: 'x0' },
                { label: 'y₀ (Foxes)', val: activeExp.params.initialFoxes, key: 'y0' },
              ].map((item) => {
                const isModified = activeExp.changedParam === item.key;
                return (
                  <div
                    key={item.key}
                    className={`rounded-xl border p-2.5 ${
                      isModified
                        ? 'border-amber-500/50 bg-amber-500/10'
                        : 'border-slate-800 bg-slate-950/60'
                    }`}
                  >
                    <p className="text-[11px] text-slate-400">{item.label}</p>
                    <p
                      className={`mt-0.5 font-mono text-sm font-bold ${
                        isModified ? 'text-amber-300' : 'text-white'
                      }`}
                    >
                      {item.val}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Derived Simulation Observations */}
            <div className="mt-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Measured Simulation Observations
              </p>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-300">
                {activeExp.observations.map((obs, index) => (
                  <li
                    key={index}
                    className="rounded-lg border border-slate-800/90 bg-slate-950/50 px-3 py-2"
                  >
                    {obs}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onLoadScenario(activeExp.params)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
              >
                <PlayCircle className="h-4 w-4" />
                Load into Main Simulator
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  Scenario Population Dynamics
                </h3>
                <p className="text-xs text-slate-400">
                  Simulated curves over t = 0 to {activeExp.params.duration}
                </p>
              </div>

              {activeExp.id !== baselineExp.id && (
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200">
                  <input
                    type="checkbox"
                    checked={compareWithDefault}
                    onChange={(e) => setCompareWithDefault(e.target.checked)}
                    className="h-3.5 w-3.5 accent-emerald-500"
                  />
                  Overlay Scenario A (Default)
                </label>
              )}
            </div>

            <div className="h-[340px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mergedChartData} margin={{ top: 10, right: 16, left: 4, bottom: 18 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.14)" />
                  <XAxis
                    dataKey="time"
                    type="number"
                    domain={[0, activeExp.params.duration]}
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
                    width={50}
                    label={{
                      value: 'Population',
                      angle: -90,
                      position: 'insideLeft',
                      fill: '#cbd5e1',
                      fontSize: 12,
                    }}
                  />
                  <Tooltip content={<ComparisonTooltip />} />
                  <Legend verticalAlign="top" height={34} wrapperStyle={{ fontSize: '11px' }} />

                  <Line
                    type="monotone"
                    dataKey="rabbits"
                    name={`${activeExp.code} Rabbits`}
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={false}
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="foxes"
                    name={`${activeExp.code} Foxes`}
                    stroke="#f97316"
                    strokeWidth={2.5}
                    dot={false}
                    isAnimationActive={false}
                  />

                  {compareWithDefault && activeExp.id !== baselineExp.id && (
                    <>
                      <Line
                        type="monotone"
                        dataKey="baseRabbits"
                        name="Default Rabbits (Scenario A)"
                        stroke="#6ee7b7"
                        strokeDasharray="4 4"
                        strokeOpacity={0.55}
                        strokeWidth={1.6}
                        dot={false}
                        isAnimationActive={false}
                      />
                      <Line
                        type="monotone"
                        dataKey="baseFoxes"
                        name="Default Foxes (Scenario A)"
                        stroke="#fdba74"
                        strokeDasharray="4 4"
                        strokeOpacity={0.55}
                        strokeWidth={1.6}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </>
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
