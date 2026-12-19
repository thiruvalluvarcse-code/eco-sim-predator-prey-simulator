import React from 'react';
import { EcoLogo } from './EcoLogo';

export function AboutSection() {
  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-2xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <EcoLogo size={48} />
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                    About Project
                  </p>
                  <h2 className="text-2xl font-extrabold text-white">ECO-SIM</h2>
                </div>
              </div>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                  <dt className="text-xs text-slate-400">Project Name</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    ECO-SIM — Predator &amp; Prey Dynamics Simulator
                  </dd>
                </div>
                <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                  <dt className="text-xs text-slate-400">Project Type</dt>
                  <dd className="mt-0.5 font-semibold text-white">
                    Scientific Simulation / Educational Web Application
                  </dd>
                </div>
                <div className="flex flex-col rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                  <dt className="text-xs text-slate-400">Mathematical Model</dt>
                  <dd className="mt-0.5 font-semibold text-emerald-300">
                    Lotka–Volterra Predator–Prey Model (RK4 Numerical Integration)
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-lg font-bold text-white">Educational Objective</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                ECO-SIM is designed to help students, educators, and curious learners bridge abstract
                differential equations with intuitive visual behavior. By adjusting biological rate
                coefficients in real time, observing an animated ecosystem, inspecting phase-space
                trajectories, and exporting raw numerical data, learners can build concrete intuition
                for coupled nonlinear systems and ecological population cycles.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3.5">
                  <p className="text-xs font-semibold text-emerald-300">Browser-Native Math</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Zero backend required; deterministic RK4 solver runs directly in the browser.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3.5">
                  <p className="text-xs font-semibold text-orange-300">Open Data Export</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Export complete time series, derivatives, and parameters to CSV for lab reports.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3.5">
                  <p className="text-xs font-semibold text-sky-300">Interactive Experiments</p>
                  <p className="mt-1 text-xs text-slate-400">
                    Test parameter sensitivity across five curated baseline and perturbation scenarios.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>ECO-SIM • Lotka–Volterra Predator &amp; Prey Dynamics Simulator</p>
          <p>Client-side RK4 Scientific Simulation • Educational Use</p>
        </footer>
      </div>
    </section>
  );
}
