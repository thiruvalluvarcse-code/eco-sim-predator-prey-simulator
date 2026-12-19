import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  FastForward,
  Download,
  Rabbit,
  Flame,
  Clock,
  Activity,
  Database,
  AlertTriangle,
} from 'lucide-react';
import { ParameterControls } from './ParameterControls';
import { EcosystemCanvas } from './EcosystemCanvas';
import { PopulationChart } from './PopulationChart';
import { PhaseSpaceChart } from './PhaseSpaceChart';
import { EquilibriumPanel } from './EquilibriumPanel';
import { downloadSimulationCsv } from '../utils/csvExport';

const STATUS_BADGE = {
  ready: {
    label: 'Ready',
    style: 'border-sky-500/30 bg-sky-500/15 text-sky-300',
  },
  running: {
    label: 'Running',
    style: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
  },
  paused: {
    label: 'Paused',
    style: 'border-amber-500/40 bg-amber-500/15 text-amber-300',
  },
  completed: {
    label: 'Completed',
    style: 'border-indigo-500/40 bg-indigo-500/15 text-indigo-300',
  },
};

export function SimulationDashboard({
  params,
  simulationResult,
  currentIndex,
  setCurrentIndex,
  status,
  setStatus,
  onChangeParam,
  onRestoreDefaults,
}) {
  const [speedMultiplier, setSpeedMultiplier] = useState(2);
  const [showFullPrediction, setShowFullPrediction] = useState(false);
  const [exportNotice, setExportNotice] = useState('');

  const { data, equilibrium, numericalWarning } = simulationResult;
  const maxIndex = Math.max(0, data.length - 1);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const currentPoint = data[safeIndex] ?? {
    time: 0,
    rabbits: params.initialRabbits,
    foxes: params.initialFoxes,
    dxdt: 0,
    dydt: 0,
  };

  const visibleData = data.slice(0, safeIndex + 1);

  useEffect(() => {
    if (status !== 'running') return undefined;

    const intervalMs = 45;
    const stepAdvance = Math.max(1, Math.round(speedMultiplier * 2));

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => {
        const next = prev + stepAdvance;
        if (next >= maxIndex) {
          setStatus('completed');
          return maxIndex;
        }
        return next;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [status, speedMultiplier, maxIndex, setCurrentIndex, setStatus]);

  const handleStart = () => {
    if (safeIndex >= maxIndex || status === 'completed') {
      setCurrentIndex(0);
    }
    setStatus('running');
  };

  const handlePause = () => {
    if (status === 'running') {
      setStatus('paused');
    }
  };

  const handleResume = () => {
    if (status === 'paused' && safeIndex < maxIndex) {
      setStatus('running');
    }
  };

  const handleReset = () => {
    setStatus('ready');
    setCurrentIndex(0);
    setShowFullPrediction(false);
  };

  const handleRunFull = () => {
    setStatus('completed');
    setCurrentIndex(maxIndex);
    setShowFullPrediction(true);
  };

  const handleExportCsv = () => {
    downloadSimulationCsv(simulationResult);
    setExportNotice(`Exported ${data.length} simulation rows to CSV.`);
    window.setTimeout(() => setExportNotice(''), 3500);
  };

  const statusMeta = STATUS_BADGE[status] ?? STATUS_BADGE.ready;

  return (
    <section id="simulation" className="border-b border-slate-800/80 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Controls Toolbar */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Interactive Numerical Workbench
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Simulation Dashboard
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Control the simulation timeline, tune biological parameters, and inspect phase-space trajectories.
            </p>
          </div>

          {/* Primary Action Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleStart}
              disabled={status === 'running'}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Play className="h-3.5 w-3.5" />
              Start Simulation
            </button>

            <button
              type="button"
              onClick={handlePause}
              disabled={status !== 'running'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2.5 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Pause className="h-3.5 w-3.5" />
              Pause Simulation
            </button>

            <button
              type="button"
              onClick={handleResume}
              disabled={status !== 'paused'}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-500/15 px-3.5 py-2.5 text-xs font-bold text-sky-200 transition hover:bg-sky-500/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5" />
              Resume Simulation
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Simulation
            </button>

            <button
              type="button"
              onClick={handleRunFull}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/40 bg-indigo-500/15 px-3.5 py-2.5 text-xs font-bold text-indigo-200 transition hover:bg-indigo-500/25"
            >
              <FastForward className="h-3.5 w-3.5" />
              Run Full Simulation
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              <Download className="h-3.5 w-3.5" />
              Export Results
            </button>
          </div>
        </div>

        {/* Speed Selector & Notices */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <span className="font-medium text-slate-400">Playback Speed:</span>
            {[0.5, 1, 2, 4].map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSpeedMultiplier(spd)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold transition ${
                  speedMultiplier === spd
                    ? 'border-emerald-500/60 bg-emerald-500/20 text-emerald-300'
                    : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white'
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>

          {exportNotice && (
            <div
              role="status"
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
            >
              {exportNotice}
            </div>
          )}
        </div>

        {numericalWarning && (
          <div
            role="alert"
            className="mb-6 flex items-center gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200"
          >
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            <span>{numericalWarning}</span>
          </div>
        )}

        {/* Live Telemetry Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Rabbit Population</span>
              <Rabbit className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-extrabold text-emerald-300">
              {currentPoint.rabbits.toFixed(2)}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Rounded count: {Math.round(currentPoint.rabbits)} rabbits
            </p>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Fox Population</span>
              <Flame className="h-4 w-4 text-orange-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-extrabold text-orange-300">
              {currentPoint.foxes.toFixed(2)}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Rounded count: {Math.round(currentPoint.foxes)} foxes
            </p>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Simulation Time</span>
              <Clock className="h-4 w-4 text-sky-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-extrabold text-white">
              {currentPoint.time.toFixed(1)}
              <span className="ml-1 text-sm font-normal text-slate-400">/ {params.duration}</span>
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-150"
                style={{
                  width: `${Math.min(100, (currentPoint.time / Math.max(1, params.duration)) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Simulation Status</span>
              <Activity className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="mt-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${statusMeta.style}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {statusMeta.label}
              </span>
            </div>
            <p className="mt-2 text-[11px] text-slate-400">RK4 step dt = 0.02</p>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Generated Data Points</span>
              <Database className="h-4 w-4 text-teal-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-extrabold text-white">
              {visibleData.length}
              <span className="ml-1 text-sm font-normal text-slate-400">/ {data.length}</span>
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Sampled every {simulationResult.sampleDt} time units
            </p>
          </div>
        </div>

        {/* Main Workspace Grid: Parameter Panel + Ecosystem + Charts */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ParameterControls
              params={params}
              onChangeParam={onChangeParam}
              onRestoreDefaults={onRestoreDefaults}
            />
          </div>

          <div className="space-y-6 lg:col-span-8">
            <EcosystemCanvas
              rabbits={currentPoint.rabbits}
              foxes={currentPoint.foxes}
              isRunning={status === 'running'}
              simulationTime={currentPoint.time}
              duration={params.duration}
            />

            <PopulationChart
              visibleData={visibleData}
              fullData={data}
              showFullPrediction={showFullPrediction}
              onToggleFullPrediction={setShowFullPrediction}
              duration={params.duration}
              equilibrium={equilibrium}
            />

            <PhaseSpaceChart
              fullData={data}
              visibleData={visibleData}
              currentPoint={currentPoint}
              equilibrium={equilibrium}
            />
          </div>
        </div>

        <div className="mt-6">
          <EquilibriumPanel
            equilibrium={equilibrium}
            params={params}
            currentPoint={currentPoint}
          />
        </div>
      </div>
    </section>
  );
}
