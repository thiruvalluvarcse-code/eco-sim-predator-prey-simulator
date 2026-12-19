import React from 'react';
import { ArrowRight, BookOpen, Sparkles, Sigma, Activity } from 'lucide-react';
import { EcoLogo } from './EcoLogo';
import { RabbitIllustration, FoxIllustration } from './AnimalIcons';

export function HeroSection({ onExploreSimulation }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/80 pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      {/* Subtle decorative grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:42px_42px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left column: Branding & Copy */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>ECO-SIM • Scientific Differential Equation Simulator</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Predator &amp; Prey{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-orange-400 bg-clip-text text-transparent">
                Dynamics
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Explore how rabbit (prey) and fox (predator) populations rise and fall together in
              continuous biological cycles. Built on the classical{' '}
              <strong className="font-semibold text-white">Lotka–Volterra</strong> coupled
              differential equations and solved in real time using fourth-order Runge–Kutta (RK4)
              numerical integration.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#simulation"
                onClick={onExploreSimulation}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-[#060d1f]"
              >
                <Activity className="h-4 w-4" />
                Explore Simulation
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#learning"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-emerald-500/50 hover:bg-slate-800/80"
              >
                <BookOpen className="h-4 w-4 text-emerald-400" />
                Learn the Model
              </a>
            </div>

            {/* Brief explanation strip */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="glass-card-subtle rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <Sigma className="h-4 w-4" />
                  Prey Growth vs. Predation
                </div>
                <p className="mt-1.5 font-mono text-sm text-white">dx/dt = αx − βxy</p>
                <p className="mt-1 text-xs text-slate-400">
                  Rabbits reproduce exponentially at rate α and decline through encounters with
                  foxes at rate β.
                </p>
              </div>

              <div className="glass-card-subtle rounded-xl p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-300">
                  <Sigma className="h-4 w-4" />
                  Predator Gain vs. Mortality
                </div>
                <p className="mt-1.5 font-mono text-sm text-white">dy/dt = δxy − γy</p>
                <p className="mt-1 text-xs text-slate-400">
                  Foxes grow proportionally to consumed prey at rate δ and decline naturally at rate
                  γ.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Animated Ecosystem Preview Card */}
          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <EcoLogo size={36} />
                  <div>
                    <p className="text-sm font-bold text-white">ECO-SIM Model Overview</p>
                    <p className="text-xs text-slate-400">Idealized Two-Species Interaction</p>
                  </div>
                </div>
                <span className="rounded-full bg-sky-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300">
                  ODE System
                </span>
              </div>

              {/* Animated Rabbit & Fox Showcase */}
              <div className="relative my-6 flex items-center justify-around rounded-xl border border-slate-800/90 bg-gradient-to-b from-[#081733] to-[#07211d]/70 px-4 py-8">
                <div className="flex flex-col items-center text-center">
                  <div className="animate-hop-gentle rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 shadow-lg shadow-emerald-500/10">
                    <RabbitIllustration className="h-20 w-20" />
                  </div>
                  <span className="mt-3 text-sm font-bold text-emerald-300">Prey: Rabbits (x)</span>
                  <span className="text-xs text-slate-400">Default x₀ = 10 • α = 1.0</span>
                </div>

                {/* Interaction cycle arrows */}
                <div className="flex flex-col items-center gap-1 px-2">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                    +δxy
                  </span>
                  <div className="h-px w-12 bg-gradient-to-r from-emerald-400 to-orange-400" />
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    Cycle
                  </span>
                  <div className="h-px w-12 bg-gradient-to-r from-orange-400 to-emerald-400" />
                  <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-2 py-0.5 font-mono text-[11px] text-orange-300">
                    −βxy
                  </span>
                </div>

                <div className="flex flex-col items-center text-center">
                  <div className="animate-prowl-gentle rounded-2xl border border-orange-500/30 bg-orange-500/10 p-3 shadow-lg shadow-orange-500/10">
                    <FoxIllustration className="h-20 w-20" />
                  </div>
                  <span className="mt-3 text-sm font-bold text-orange-300">Predator: Foxes (y)</span>
                  <span className="text-xs text-slate-400">Default y₀ = 5 • γ = 1.5</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-[11px] text-slate-400">Solver</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-white">RK4</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-[11px] text-slate-400">Step Size</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-emerald-300">dt = 0.02</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-[11px] text-slate-400">Default Horizon</p>
                  <p className="mt-0.5 font-mono text-sm font-bold text-orange-300">T = 100</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
