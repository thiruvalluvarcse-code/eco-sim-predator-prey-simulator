/**
 * Generates and downloads a scientifically structured CSV file containing
 * simulation parameters, initial conditions, equilibrium values, and time-series data.
 */
export function generateSimulationCsv({ params, equilibrium, data }) {
  const lines = [
    '# ECO-SIM: Lotka-Volterra Predator-Prey Simulation Export',
    `# Generated At,${new Date().toISOString()}`,
    '# Model Equations,dx/dt = alpha*x - beta*x*y | dy/dt = delta*x*y - gamma*y',
    `# Parameter alpha (Rabbit Birth Rate),${params.alpha}`,
    `# Parameter beta (Predation Rate),${params.beta}`,
    `# Parameter gamma (Fox Death Rate),${params.gamma}`,
    `# Parameter delta (Predator Growth Rate),${params.delta}`,
    `# Initial Rabbit Population (x0),${params.initialRabbits}`,
    `# Initial Fox Population (y0),${params.initialFoxes}`,
    `# Simulation Duration,${params.duration}`,
    `# Rabbit Equilibrium (x* = gamma/delta),${equilibrium.rabbitEquilibrium ?? 'N/A'}`,
    `# Fox Equilibrium (y* = alpha/beta),${equilibrium.foxEquilibrium ?? 'N/A'}`,
    'Time,Rabbit_Population,Fox_Population,Rabbit_Rate_dx_dt,Fox_Rate_dy_dt',
  ];

  for (const row of data) {
    lines.push(
      `${row.time},${row.rabbits},${row.foxes},${row.dxdt},${row.dydt}`
    );
  }

  return lines.join('\n');
}

export function downloadSimulationCsv(simulationOutput, filename = 'eco-sim-lotka-volterra.csv') {
  const csvContent = generateSimulationCsv(simulationOutput);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return csvContent;
}
