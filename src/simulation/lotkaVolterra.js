/**
 * Lotka–Volterra Predator–Prey Mathematical Model & RK4 Numerical Integrator
 *
 * Equations:
 *   dx/dt = alpha * x - beta * x * y   (Prey / Rabbits)
 *   dy/dt = delta * x * y - gamma * y  (Predator / Foxes)
 */

export const DEFAULT_PARAMS = Object.freeze({
  alpha: 1.0, // Rabbit birth rate (α)
  beta: 0.1, // Predation rate (β)
  gamma: 1.5, // Fox death rate (γ)
  delta: 0.075, // Predator growth rate (δ)
  initialRabbits: 10, // Initial prey population x(0)
  initialFoxes: 5, // Initial predator population y(0)
  duration: 100, // Simulation duration (time units)
});

export const PARAM_METADATA = [
  {
    key: 'alpha',
    symbol: 'α',
    label: 'Rabbit Birth Rate',
    min: 0.1,
    max: 3.0,
    step: 0.05,
    unit: '1/t',
    description: 'Intrinsic per-capita growth rate of rabbits in absence of foxes.',
    accent: 'emerald',
  },
  {
    key: 'beta',
    symbol: 'β',
    label: 'Predation Rate',
    min: 0.01,
    max: 0.5,
    step: 0.005,
    unit: '1/(fox·t)',
    description: 'Rate at which predator–prey encounters reduce the rabbit population.',
    accent: 'amber',
  },
  {
    key: 'gamma',
    symbol: 'γ',
    label: 'Fox Death Rate',
    min: 0.1,
    max: 3.0,
    step: 0.05,
    unit: '1/t',
    description: 'Natural per-capita mortality rate of foxes when prey is absent.',
    accent: 'orange',
  },
  {
    key: 'delta',
    symbol: 'δ',
    label: 'Predator Growth Rate',
    min: 0.01,
    max: 0.3,
    step: 0.005,
    unit: '1/(rabbit·t)',
    description: 'Efficiency of converting consumed rabbits into new fox population.',
    accent: 'sky',
  },
  {
    key: 'initialRabbits',
    symbol: 'x₀',
    label: 'Initial Rabbit Population',
    min: 1,
    max: 200,
    step: 1,
    unit: 'rabbits',
    description: 'Starting prey count at time t = 0.',
    accent: 'emerald',
  },
  {
    key: 'initialFoxes',
    symbol: 'y₀',
    label: 'Initial Fox Population',
    min: 1,
    max: 100,
    step: 1,
    unit: 'foxes',
    description: 'Starting predator count at time t = 0.',
    accent: 'orange',
  },
  {
    key: 'duration',
    symbol: 'T',
    label: 'Simulation Duration',
    min: 10,
    max: 250,
    step: 5,
    unit: 'time units',
    description: 'Total modeled time horizon from t = 0 to t = T.',
    accent: 'slate',
  },
];

export const PARAM_BOUNDS = Object.fromEntries(
  PARAM_METADATA.map((item) => [item.key, { min: item.min, max: item.max }])
);

const MAX_POPULATION_LIMIT = 1e6;

function clampFinite(value, min, max, fallback) {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

/**
 * Validates and sanitizes simulation parameters, preventing NaN, Infinity, and negative values.
 */
export function validateParameters(rawParams = {}) {
  return {
    alpha: clampFinite(rawParams.alpha, 0.01, 5.0, DEFAULT_PARAMS.alpha),
    beta: clampFinite(rawParams.beta, 0.001, 2.0, DEFAULT_PARAMS.beta),
    gamma: clampFinite(rawParams.gamma, 0.01, 5.0, DEFAULT_PARAMS.gamma),
    delta: clampFinite(rawParams.delta, 0.001, 2.0, DEFAULT_PARAMS.delta),
    initialRabbits: clampFinite(
      rawParams.initialRabbits,
      0,
      1000,
      DEFAULT_PARAMS.initialRabbits
    ),
    initialFoxes: clampFinite(
      rawParams.initialFoxes,
      0,
      1000,
      DEFAULT_PARAMS.initialFoxes
    ),
    duration: clampFinite(rawParams.duration, 5, 500, DEFAULT_PARAMS.duration),
  };
}

/**
 * Computes instantaneous derivatives (dx/dt, dy/dt) at state (x, y).
 */
export function computeDerivatives(x, y, { alpha, beta, gamma, delta }) {
  const safeX = Number.isFinite(x) && x > 0 ? x : 0;
  const safeY = Number.isFinite(y) && y > 0 ? y : 0;
  const dxdt = alpha * safeX - beta * safeX * safeY;
  const dydt = delta * safeX * safeY - gamma * safeY;
  return {
    dxdt: Number.isFinite(dxdt) ? dxdt : 0,
    dydt: Number.isFinite(dydt) ? dydt : 0,
  };
}

/**
 * Computes theoretical nontrivial coexistence equilibrium:
 *   x* = gamma / delta (Rabbits)
 *   y* = alpha / beta  (Foxes)
 */
export function computeEquilibrium(rawParams) {
  const { alpha, beta, gamma, delta } = validateParameters(rawParams);
  const rabbitEquilibrium = delta > 0 ? gamma / delta : null;
  const foxEquilibrium = beta > 0 ? alpha / beta : null;
  return {
    rabbitEquilibrium:
      rabbitEquilibrium !== null && Number.isFinite(rabbitEquilibrium)
        ? Number(rabbitEquilibrium.toFixed(4))
        : null,
    foxEquilibrium:
      foxEquilibrium !== null && Number.isFinite(foxEquilibrium)
        ? Number(foxEquilibrium.toFixed(4))
        : null,
  };
}

/**
 * Performs a single fourth-order Runge-Kutta (RK4) integration step of size dt.
 */
export function rk4Step(x, y, dt, params) {
  const k1 = computeDerivatives(x, y, params);
  const k2 = computeDerivatives(
    x + 0.5 * dt * k1.dxdt,
    y + 0.5 * dt * k1.dydt,
    params
  );
  const k3 = computeDerivatives(
    x + 0.5 * dt * k2.dxdt,
    y + 0.5 * dt * k2.dydt,
    params
  );
  const k4 = computeDerivatives(x + dt * k3.dxdt, y + dt * k3.dydt, params);

  const nextX = x + (dt / 6) * (k1.dxdt + 2 * k2.dxdt + 2 * k3.dxdt + k4.dxdt);
  const nextY = y + (dt / 6) * (k1.dydt + 2 * k2.dydt + 2 * k3.dydt + k4.dydt);

  const validX = Number.isFinite(nextX) ? Math.max(0, nextX) : x;
  const validY = Number.isFinite(nextY) ? Math.max(0, nextY) : y;

  return {
    x: Math.min(validX, MAX_POPULATION_LIMIT),
    y: Math.min(validY, MAX_POPULATION_LIMIT),
    overflow: validX > MAX_POPULATION_LIMIT || validY > MAX_POPULATION_LIMIT,
  };
}

/**
 * Estimates cycle period from local maxima in a time-series array.
 */
function estimateCyclePeriod(data, field) {
  if (!data || data.length < 5) return null;
  const peaks = [];
  for (let i = 1; i < data.length - 1; i += 1) {
    const prev = data[i - 1][field];
    const curr = data[i][field];
    const next = data[i + 1][field];
    if (curr > prev && curr >= next) {
      peaks.push(data[i].time);
    }
  }
  if (peaks.length < 2) return null;
  let totalDiff = 0;
  for (let i = 1; i < peaks.length; i += 1) {
    totalDiff += peaks[i] - peaks[i - 1];
  }
  return Number((totalDiff / (peaks.length - 1)).toFixed(2));
}

/**
 * Computes summary statistics strictly from simulated data points.
 */
export function summarizeSimulation(data) {
  if (!data || data.length === 0) {
    return {
      minRabbits: 0,
      maxRabbits: 0,
      avgRabbits: 0,
      finalRabbits: 0,
      minFoxes: 0,
      maxFoxes: 0,
      avgFoxes: 0,
      finalFoxes: 0,
      rabbitPeriod: null,
      foxPeriod: null,
    };
  }

  let minRabbits = Infinity;
  let maxRabbits = -Infinity;
  let sumRabbits = 0;
  let minFoxes = Infinity;
  let maxFoxes = -Infinity;
  let sumFoxes = 0;

  for (const point of data) {
    if (point.rabbits < minRabbits) minRabbits = point.rabbits;
    if (point.rabbits > maxRabbits) maxRabbits = point.rabbits;
    sumRabbits += point.rabbits;

    if (point.foxes < minFoxes) minFoxes = point.foxes;
    if (point.foxes > maxFoxes) maxFoxes = point.foxes;
    sumFoxes += point.foxes;
  }

  const last = data[data.length - 1];
  return {
    minRabbits: Number(minRabbits.toFixed(2)),
    maxRabbits: Number(maxRabbits.toFixed(2)),
    avgRabbits: Number((sumRabbits / data.length).toFixed(2)),
    finalRabbits: Number(last.rabbits.toFixed(2)),
    minFoxes: Number(minFoxes.toFixed(2)),
    maxFoxes: Number(maxFoxes.toFixed(2)),
    avgFoxes: Number((sumFoxes / data.length).toFixed(2)),
    finalFoxes: Number(last.foxes.toFixed(2)),
    rabbitPeriod: estimateCyclePeriod(data, 'rabbits'),
    foxPeriod: estimateCyclePeriod(data, 'foxes'),
  };
}

/**
 * Runs the full Lotka–Volterra simulation using RK4 integration.
 *
 * Uses internal step size dt = 0.02 and records points at sampleDt = 0.2
 * (or scaled cleanly for very long durations) for responsive rendering.
 */
export function runLotkaVolterraSimulation(rawParams, options = {}) {
  const params = validateParameters(rawParams);
  const dt = options.dt ?? 0.02;
  const sampleEverySteps = options.sampleEverySteps ?? 10; // 10 * 0.02 = 0.2 time units per recorded point
  const totalSteps = Math.max(1, Math.round(params.duration / dt));

  let x = params.initialRabbits;
  let y = params.initialFoxes;
  let numericalWarning = null;

  const data = [];
  const pushPoint = (stepIndex, currX, currY) => {
    const time = Number((stepIndex * dt).toFixed(3));
    const derivs = computeDerivatives(currX, currY, params);
    data.push({
      time,
      rabbits: Number(currX.toFixed(4)),
      foxes: Number(currY.toFixed(4)),
      dxdt: Number(derivs.dxdt.toFixed(4)),
      dydt: Number(derivs.dydt.toFixed(4)),
    });
  };

  pushPoint(0, x, y);

  for (let step = 1; step <= totalSteps; step += 1) {
    const next = rk4Step(x, y, dt, params);
    x = next.x;
    y = next.y;

    if (next.overflow && !numericalWarning) {
      numericalWarning =
        'Population exceeded safe display bounds and was clamped to preserve numerical stability.';
    }

    if (step % sampleEverySteps === 0 || step === totalSteps) {
      pushPoint(step, x, y);
    }
  }

  const equilibrium = computeEquilibrium(params);
  const summary = summarizeSimulation(data);

  return {
    params,
    dt,
    sampleDt: Number((dt * sampleEverySteps).toFixed(4)),
    data,
    equilibrium,
    summary,
    numericalWarning,
  };
}
