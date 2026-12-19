import React from 'react';
import { BookOpen, RefreshCw, Sigma, Compass, HelpCircle } from 'lucide-react';

export function LearningSection() {
  return (
    <section id="learning" className="border-b border-slate-800/80 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Educational Guide
          </p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Understanding the Lotka–Volterra Model
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            A clear, beginner-friendly guide to ecological interactions, differential equations,
            population cycles, equilibrium states, and phase-space geometry.
          </p>
        </div>

        {/* Core Concepts Grid */}
        <div className="grid gap-5 md:grid-cols-3">
          <article className="glass-card rounded-2xl p-6">
            <span className="inline-flex rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-300">
              Prey (Rabbits • x)
            </span>
            <h3 className="mt-3 text-lg font-bold text-white">What is Prey?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Prey are organisms hunted and consumed by another species for food. In ECO-SIM,
              rabbits represent the prey population <span className="font-mono text-emerald-300">x(t)</span>.
              When predators are scarce, prey reproduce rapidly and their population grows.
            </p>
          </article>

          <article className="glass-card rounded-2xl p-6">
            <span className="inline-flex rounded-lg border border-orange-500/30 bg-orange-500/10 px-2.5 py-1 text-xs font-bold text-orange-300">
              Predator (Foxes • y)
            </span>
            <h3 className="mt-3 text-lg font-bold text-white">What is a Predator?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              A predator is an organism that hunts and feeds on prey to survive and reproduce.
              Foxes represent the predator population <span className="font-mono text-orange-300">y(t)</span>.
              Without enough rabbits to eat, the fox population naturally declines.
            </p>
          </article>

          <article className="glass-card rounded-2xl p-6">
            <span className="inline-flex rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-bold text-sky-300">
              Mathematical Framework
            </span>
            <h3 className="mt-3 text-lg font-bold text-white">What is the Lotka–Volterra Model?</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Independently proposed by Alfred Lotka (1925) and Vito Volterra (1926), it is a pair of
              first-order nonlinear differential equations that describe how two interacting species
              affect each other&apos;s population growth rates over time.
            </p>
          </article>
        </div>

        {/* Equation Breakdown */}
        <div className="mt-6 glass-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Sigma className="h-5 w-5 text-emerald-400" />
            <h3 className="text-xl font-bold text-white">How Do the Equations Work?</h3>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                1. Prey Equation (Rabbits)
              </p>
              <p className="mt-2 font-mono text-xl font-extrabold text-white">
                dx/dt = <span className="text-emerald-300">αx</span> −{' '}
                <span className="text-rose-300">βxy</span>
              </p>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300">
                <li>
                  <strong className="font-mono text-emerald-300">+αx</strong>: Natural rabbit
                  births. More rabbits produce more offspring proportionally to birth rate{' '}
                  <span className="font-mono">α</span>.
                </li>
                <li>
                  <strong className="font-mono text-rose-300">−βxy</strong>: Losses due to
                  predation. Encounters depend on both rabbit (<span className="font-mono">x</span>)
                  and fox (<span className="font-mono">y</span>) populations multiplied together.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-orange-500/25 bg-orange-500/5 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-orange-300">
                2. Predator Equation (Foxes)
              </p>
              <p className="mt-2 font-mono text-xl font-extrabold text-white">
                dy/dt = <span className="text-sky-300">δxy</span> −{' '}
                <span className="text-orange-300">γy</span>
              </p>
              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300">
                <li>
                  <strong className="font-mono text-sky-300">+δxy</strong>: Predator reproduction
                  from hunting success. Consuming rabbits converts prey energy into new foxes at
                  rate <span className="font-mono">δ</span>.
                </li>
                <li>
                  <strong className="font-mono text-orange-300">−γy</strong>: Natural fox mortality.
                  If rabbits disappear (<span className="font-mono">x = 0</span>), foxes decline
                  exponentially at death rate <span className="font-mono">γ</span>.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Equilibrium, Phase Plot & Cycle Diagram */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 text-amber-300">
                <HelpCircle className="h-5 w-5" />
                <h3 className="text-lg font-bold text-white">What is Population Equilibrium?</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Population equilibrium is a mathematical balance point{' '}
                <span className="font-mono text-amber-300">(x*, y*)</span> where both growth rates
                become zero (<span className="font-mono">dx/dt = 0</span> and{' '}
                <span className="font-mono">dy/dt = 0</span>). Solving the equations gives:
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-sm">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-emerald-300">
                  x* = γ / δ
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-orange-300">
                  y* = α / β
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Notice an interesting counter-intuitive fact: the rabbit equilibrium depends on fox
                parameters (<span className="font-mono">γ, δ</span>), while the fox equilibrium
                depends on rabbit parameters (<span className="font-mono">α, β</span>).
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 text-sky-300">
                <Compass className="h-5 w-5" />
                <h3 className="text-lg font-bold text-white">What is a Phase Plot?</h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Instead of plotting populations against time, a phase-space plot places{' '}
                <span className="text-emerald-300">Rabbits (x)</span> on the horizontal axis and{' '}
                <span className="text-orange-300">Foxes (y)</span> on the vertical axis. Each point
                represents the state of the ecosystem at a given moment, and moving counterclockwise
                around a closed loop shows one complete predator–prey cycle.
              </p>
            </div>
          </div>

          {/* 4-Stage Cycle Diagram */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-6">
            <div className="flex items-center gap-2 text-emerald-300">
              <RefreshCw className="h-5 w-5" />
              <h3 className="text-lg font-bold text-white">Why Do Population Cycles Occur?</h3>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              Predator and prey populations follow a repeating four-phase feedback loop, with
              predators lagging slightly behind prey peaks:
            </p>

            {/* Clean Educational SVG Diagram */}
            <div className="mt-5 rounded-xl border border-slate-800/90 bg-slate-950/60 p-4">
              <svg
                viewBox="0 0 520 310"
                className="h-auto w-full"
                role="img"
                aria-label="Four-stage predator-prey feedback cycle diagram"
              >
                <defs>
                  <marker
                    id="cycleArrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
                  </marker>
                </defs>

                {/* Stage 1 (Top) */}
                <rect x="140" y="14" width="240" height="62" rx="12" fill="#064e3b" fillOpacity="0.45" stroke="#10b981" strokeWidth="1.5" />
                <text x="260" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">
                  1. Few Foxes → Rabbits Thrive
                </text>
                <text x="260" y="58" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  Low predation lets prey grow rapidly (dx/dt &gt; 0)
                </text>

                {/* Stage 2 (Right) */}
                <rect x="300" y="124" width="206" height="62" rx="12" fill="#7c2d12" fillOpacity="0.45" stroke="#f97316" strokeWidth="1.5" />
                <text x="403" y="148" textAnchor="middle" fill="#fdba74" fontSize="13" fontWeight="700">
                  2. Abundant Food → Foxes Rise
                </text>
                <text x="403" y="168" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  High prey fuels fox births (dy/dt &gt; 0)
                </text>

                {/* Stage 3 (Bottom) */}
                <rect x="140" y="234" width="240" height="62" rx="12" fill="#7f1d1d" fillOpacity="0.4" stroke="#fb7185" strokeWidth="1.5" />
                <text x="260" y="258" textAnchor="middle" fill="#fda4af" fontSize="13" fontWeight="700">
                  3. Many Foxes → Rabbits Decline
                </text>
                <text x="260" y="278" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  Heavy predation shrinks prey (dx/dt &lt; 0)
                </text>

                {/* Stage 4 (Left) */}
                <rect x="14" y="124" width="206" height="62" rx="12" fill="#0c4a6e" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="117" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontWeight="700">
                  4. Scarce Prey → Foxes Starve
                </text>
                <text x="117" y="168" textAnchor="middle" fill="#cbd5e1" fontSize="11">
                  Mortality exceeds growth (dy/dt &lt; 0)
                </text>

                {/* Connecting Arrows */}
                <path d="M 380 48 Q 430 70 430 116" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#cycleArrow)" />
                <path d="M 430 188 Q 430 232 386 254" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#cycleArrow)" />
                <path d="M 136 256 Q 90 232 90 192" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#cycleArrow)" />
                <path d="M 90 120 Q 90 72 134 48" fill="none" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#cycleArrow)" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
