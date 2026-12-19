import React from 'react';
import { AlertCircle, CloudRain, ShieldAlert, Scale, Layers } from 'lucide-react';

const LIMITATIONS = [
  {
    icon: CloudRain,
    title: '1. No Seasonal Changes, Weather, or Food Limits',
    description:
      'Seasonal temperature shifts, droughts, winters, and plant/grass availability are not represented. In the ideal equations, rabbits have unlimited food and can grow indefinitely if foxes are absent.',
  },
  {
    icon: ShieldAlert,
    title: '2. Disease, Migration & Other Interactions Excluded',
    description:
      'Real populations experience infectious diseases, immigration/emigration, territorial competition, age structure, and interactions with other predators or competing herbivores.',
  },
  {
    icon: Scale,
    title: '3. No Carrying Capacity or Predator Saturation',
    description:
      'The model assumes linear predation (βxy) without predator handling time or prey carrying capacity (logistic limits), which would normally dampen oscillations in real habitats.',
  },
  {
    icon: Layers,
    title: '4. Continuous Values vs. Discrete Individuals',
    description:
      'Differential equations treat populations as continuous numbers (e.g., 10.42 rabbits) and deterministic rates, ignoring random births/deaths and extinction thresholds at very low counts.',
  },
];

export function LimitationsSection() {
  return (
    <section id="limitations" className="border-b border-slate-800/80 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Scientific Context
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Real-World Limitations of the Ideal Model
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs font-medium text-amber-200">
            <AlertCircle className="h-4 w-4 text-amber-400" />
            Actual ecosystems are significantly more complex than this two-equation model.
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {LIMITATIONS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
