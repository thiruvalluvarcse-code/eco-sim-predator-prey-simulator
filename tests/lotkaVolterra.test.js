import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_PARAMS,
  computeDerivatives,
  computeEquilibrium,
  runLotkaVolterraSimulation,
  validateParameters,
} from '../src/simulation/lotkaVolterra.js';
import { EXPERIMENT_SCENARIOS, buildScenarioResult } from '../src/simulation/scenarios.js';
import { generateSimulationCsv } from '../src/utils/csvExport.js';

function lotkaVolterraInvariant(x, y, { alpha, beta, gamma, delta }) {
  return delta * x - gamma * Math.log(x) + beta * y - alpha * Math.log(y);
}

test('computeEquilibrium computes exact theoretical coexistence points', () => {
  const eq = computeEquilibrium(DEFAULT_PARAMS);
  // x* = 1.5 / 0.075 = 20, y* = 1.0 / 0.1 = 10
  assert.equal(eq.rabbitEquilibrium, 20);
  assert.equal(eq.foxEquilibrium, 10);
});

test('derivatives vanish at theoretical equilibrium', () => {
  const eq = computeEquilibrium(DEFAULT_PARAMS);
  const derivs = computeDerivatives(
    eq.rabbitEquilibrium,
    eq.foxEquilibrium,
    DEFAULT_PARAMS
  );
  assert.ok(Math.abs(derivs.dxdt) < 1e-12);
  assert.ok(Math.abs(derivs.dydt) < 1e-12);
});

test('RK4 preserves Lotka-Volterra first integral and stays strictly positive', () => {
  const result = runLotkaVolterraSimulation(DEFAULT_PARAMS);
  assert.equal(result.data[0].time, 0);
  assert.equal(result.data[0].rabbits, DEFAULT_PARAMS.initialRabbits);
  assert.equal(result.data[0].foxes, DEFAULT_PARAMS.initialFoxes);
  assert.equal(result.data[result.data.length - 1].time, DEFAULT_PARAMS.duration);
  assert.equal(result.numericalWarning, null);

  const v0 = lotkaVolterraInvariant(
    DEFAULT_PARAMS.initialRabbits,
    DEFAULT_PARAMS.initialFoxes,
    DEFAULT_PARAMS
  );

  for (const point of result.data) {
    assert.ok(Number.isFinite(point.rabbits) && point.rabbits > 0);
    assert.ok(Number.isFinite(point.foxes) && point.foxes > 0);
    const vt = lotkaVolterraInvariant(point.rabbits, point.foxes, DEFAULT_PARAMS);
    assert.ok(Math.abs(vt - v0) < 1e-3, `Invariant drift too large: ${Math.abs(vt - v0)}`);
  }
});

test('starting exactly at equilibrium remains stationary over 100 time units', () => {
  const result = runLotkaVolterraSimulation({
    ...DEFAULT_PARAMS,
    initialRabbits: 20,
    initialFoxes: 10,
  });
  for (const point of result.data) {
    assert.ok(Math.abs(point.rabbits - 20) < 1e-9);
    assert.ok(Math.abs(point.foxes - 10) < 1e-9);
  }
});

test('validateParameters guards against NaN, Infinity, and negative values', () => {
  const safe = validateParameters({
    alpha: NaN,
    beta: -5,
    gamma: Infinity,
    delta: 'invalid',
    initialRabbits: -10,
    initialFoxes: -2,
    duration: 0,
  });
  assert.equal(safe.alpha, DEFAULT_PARAMS.alpha);
  assert.ok(safe.beta > 0);
  assert.ok(Number.isFinite(safe.gamma));
  assert.equal(safe.delta, DEFAULT_PARAMS.delta);
  assert.equal(safe.initialRabbits, 0);
  assert.equal(safe.initialFoxes, 0);
  assert.equal(safe.duration, 5);
});

test('experiment scenarios produce valid deterministic simulations and CSV export', () => {
  const baseline = runLotkaVolterraSimulation(EXPERIMENT_SCENARIOS[0].params);
  for (const scenario of EXPERIMENT_SCENARIOS) {
    const built = buildScenarioResult(scenario, baseline);
    assert.ok(built.result.data.length > 50);
    assert.ok(built.observations.length >= 3);
  }

  const csv = generateSimulationCsv(baseline);
  assert.ok(csv.includes('Parameter alpha'));
  assert.ok(csv.includes('Time,Rabbit_Population,Fox_Population'));
  assert.ok(csv.includes('0,10,5,'));
});
