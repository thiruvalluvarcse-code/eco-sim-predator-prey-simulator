# ECO-SIM — Predator & Prey Dynamics Simulator

An interactive scientific simulation and educational web application modeling the **Lotka–Volterra Predator–Prey equations** for Rabbit (prey) and Fox (predator) populations using **fourth-order Runge–Kutta (RK4)** numerical integration.

---

## Mathematical Model

The simulator solves the coupled nonlinear ordinary differential equations:

$$\frac{dx}{dt} = \alpha x - \beta x y$$

$$\frac{dy}{dt} = \delta x y - \gamma y$$

Where:
- $x(t)$ = Rabbit (prey) population
- $y(t)$ = Fox (predator) population
- $\alpha$ = Rabbit birth rate (default `1.0`)
- $\beta$ = Predation rate (default `0.1`)
- $\gamma$ = Fox death rate (default `1.5`)
- $\delta$ = Predator growth rate (default `0.075`)

### Theoretical Coexistence Equilibrium

Setting $\frac{dx}{dt} = 0$ and $\frac{dy}{dt} = 0$ yields the nontrivial equilibrium:

$$x^* = \frac{\gamma}{\delta}, \qquad y^* = \frac{\alpha}{\beta}$$

---

## Features

- **Real-Time RK4 Solver**: Fixed integration step size `dt = 0.02` with parameter validation against `NaN`, `Infinity`, and negative populations.
- **Interactive Simulation Dashboard**: Start, Pause, Resume, Reset, Run Full Simulation, playback speed controls (`0.5x`–`4x`), and live telemetry counters.
- **Live Grassy Ecosystem Canvas**: Animated rabbits and foxes whose visual counts scale directly with the mathematical simulation state.
- **Population vs. Time Chart**: Interactive Recharts visualization with live progress and full prediction modes.
- **Phase-Space Plot**: Predator ($y$) vs. Prey ($x$) closed-loop trajectory with equilibrium $(x^*, y^*)$ and active state markers.
- **Experiment Lab**: Five predefined scenarios (A–E) with baseline overlay comparison and metrics computed directly from simulation outputs.
- **CSV Data Export**: Downloads time series, instantaneous derivatives ($dx/dt, dy/dt$), model parameters, initial conditions, and equilibrium values.
- **Educational Guide & Limitations**: Clear explanations of equations, equilibrium, phase plots, population cycles, and real-world ecological limitations.

---

## Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS v4**
- **Recharts** (scientific charts & phase-space plots)
- **Lucide React** (icons)
- **Node.js built-in test runner** (`node --test`) for mathematical verification

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run mathematical unit tests
npm test

# 3. Start local development server
npm run dev

# 4. Build production bundle
npm run build

# 5. Preview production build
npm run preview
```

---

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects **Vite** via `vercel.json`:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy** — no backend or environment variables are required.

## Deploying to GitHub Pages

The GitHub Actions workflow builds the Vite app and deploys the generated `dist` directory
whenever changes are pushed to `main` (or when manually triggered).

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push a change to `main`, or run the **Deploy to GitHub Pages** workflow from the **Actions** tab.
4. Wait for the workflow's deploy job to finish successfully. The site is published at
   `https://thiruvalluvarcse-code.github.io/eco-sim-predator-prey-simulator/`.
