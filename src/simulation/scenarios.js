import { DEFAULT_PARAMS, runLotkaVolterraSimulation } from './lotkaVolterra.js';

export const EXPERIMENT_SCENARIOS = [
  {
    id: 'scenario-a',
    code: 'Scenario A',
    title: 'Default Balanced Ecosystem',
    subtitle: 'Baseline Lotka–Volterra periodic cycle',
    changedParam: null,
    params: { ...DEFAULT_PARAMS },
    hypothesis:
      'Establishes the baseline closed-loop oscillation with α = 1.0, β = 0.1, γ = 1.5, and δ = 0.075.',
  },
  {
    id: 'scenario-b',
    code: 'Scenario B',
    title: 'Increased Rabbit Birth Rate',
    subtitle: 'Higher prey reproduction (α = 1.6)',
    changedParam: 'alpha',
    params: { ...DEFAULT_PARAMS, alpha: 1.6 },
    hypothesis:
      'Increases rabbit reproduction rate α from 1.0 to 1.6, raising fox equilibrium y* = α/β while leaving x* = γ/δ unchanged.',
  },
  {
    id: 'scenario-c',
    code: 'Scenario C',
    title: 'Increased Predation Rate',
    subtitle: 'Higher hunting efficiency (β = 0.18)',
    changedParam: 'beta',
    params: { ...DEFAULT_PARAMS, beta: 0.18 },
    hypothesis:
      'Increases capture coefficient β from 0.1 to 0.18, reducing fox equilibrium y* = α/β and altering cycle amplitude.',
  },
  {
    id: 'scenario-d',
    code: 'Scenario D',
    title: 'Increased Fox Death Rate',
    subtitle: 'Higher predator mortality (γ = 2.4)',
    changedParam: 'gamma',
    params: { ...DEFAULT_PARAMS, gamma: 2.4 },
    hypothesis:
      'Increases natural predator death rate γ from 1.5 to 2.4, raising the prey equilibrium x* = γ/δ required to sustain foxes.',
  },
  {
    id: 'scenario-e',
    code: 'Scenario E',
    title: 'Increased Predator Growth Rate',
    subtitle: 'Higher prey-to-predator conversion (δ = 0.13)',
    changedParam: 'delta',
    params: { ...DEFAULT_PARAMS, delta: 0.13 },
    hypothesis:
      'Increases predator conversion efficiency δ from 0.075 to 0.13, lowering rabbit equilibrium x* = γ/δ and speeding predator response.',
  },
];

/**
 * Generates data-derived comparison insights comparing a scenario run against Scenario A (baseline).
 */
export function buildScenarioResult(scenario, baselineResult) {
  const result = runLotkaVolterraSimulation(scenario.params);
  const { summary, equilibrium } = result;
  const baseSum = baselineResult.summary;
  const baseEq = baselineResult.equilibrium;

  const observations = [
    `Rabbit population ranges from ${summary.minRabbits.toFixed(1)} to ${summary.maxRabbits.toFixed(1)} (mean ${summary.avgRabbits.toFixed(1)} vs baseline ${baseSum.avgRabbits.toFixed(1)}).`,
    `Fox population ranges from ${summary.minFoxes.toFixed(1)} to ${summary.maxFoxes.toFixed(1)} (mean ${summary.avgFoxes.toFixed(1)} vs baseline ${baseSum.avgFoxes.toFixed(1)}).`,
    `Theoretical coexistence equilibrium: x* = ${equilibrium.rabbitEquilibrium} rabbits (baseline ${baseEq.rabbitEquilibrium}), y* = ${equilibrium.foxEquilibrium} foxes (baseline ${baseEq.foxEquilibrium}).`,
  ];

  if (summary.rabbitPeriod !== null && baseSum.rabbitPeriod !== null) {
    const periodDelta = summary.rabbitPeriod - baseSum.rabbitPeriod;
    const direction =
      Math.abs(periodDelta) < 0.05
        ? 'matches baseline'
        : periodDelta > 0
          ? `${periodDelta.toFixed(2)} time units longer than baseline`
          : `${Math.abs(periodDelta).toFixed(2)} time units shorter than baseline`;
    observations.push(
      `Measured oscillation period is ~${summary.rabbitPeriod.toFixed(2)} time units (${direction}).`
    );
  }

  return {
    ...scenario,
    result,
    observations,
  };
}
