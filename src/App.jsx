import React, { useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SimulationDashboard } from './components/SimulationDashboard';
import { ExperimentLab } from './components/ExperimentLab';
import { LearningSection } from './components/LearningSection';
import { LimitationsSection } from './components/LimitationsSection';
import { AboutSection } from './components/AboutSection';
import {
  DEFAULT_PARAMS,
  runLotkaVolterraSimulation,
  validateParameters,
} from './simulation/lotkaVolterra';

export function App() {
  const [params, setParams] = useState({ ...DEFAULT_PARAMS });
  const [status, setStatus] = useState('completed');
  const [currentIndex, setCurrentIndex] = useState(() => {
    const initial = runLotkaVolterraSimulation(DEFAULT_PARAMS);
    return Math.max(0, initial.data.length - 1);
  });

  const simulationResult = useMemo(() => runLotkaVolterraSimulation(params), [params]);

  const handleChangeParam = (key, value) => {
    setParams((prev) => {
      const updated = validateParameters({ ...prev, [key]: value });
      const nextSim = runLotkaVolterraSimulation(updated);
      setCurrentIndex((prevIdx) =>
        status === 'completed'
          ? Math.max(0, nextSim.data.length - 1)
          : Math.min(prevIdx, Math.max(0, nextSim.data.length - 1))
      );
      return updated;
    });
  };

  const handleRestoreDefaults = () => {
    const defaults = { ...DEFAULT_PARAMS };
    const sim = runLotkaVolterraSimulation(defaults);
    setParams(defaults);
    setStatus('completed');
    setCurrentIndex(Math.max(0, sim.data.length - 1));
  };

  const handleLoadScenario = (scenarioParams) => {
    const validated = validateParameters(scenarioParams);
    const sim = runLotkaVolterraSimulation(validated);
    setParams(validated);
    setStatus('completed');
    setCurrentIndex(Math.max(0, sim.data.length - 1));
    const el = document.getElementById('simulation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreSimulation = () => {
    setStatus('running');
    setCurrentIndex(0);
  };

  return (
    <div className="min-h-screen bg-[#060d1f] text-slate-100">
      <Navbar />
      <main>
        <HeroSection onExploreSimulation={handleExploreSimulation} />
        <SimulationDashboard
          params={params}
          simulationResult={simulationResult}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          status={status}
          setStatus={setStatus}
          onChangeParam={handleChangeParam}
          onRestoreDefaults={handleRestoreDefaults}
        />
        <ExperimentLab onLoadScenario={handleLoadScenario} />
        <LearningSection />
        <LimitationsSection />
        <AboutSection />
      </main>
    </div>
  );
}

export default App;
