import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CurriculumOverview from './components/CurriculumOverview';
import ModuleView from './components/ModuleView';
import { Module } from './types';
import { stages } from './data/curriculumData';
import { preloadSamples } from './utils/audioEngine';
import { useProgress } from './hooks/useProgress';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [showOverview, setShowOverview] = useState(true);

  // Single source of truth for progress — passed as props to all children
  const { completedLessons, isComplete, markComplete } = useProgress();

  // Preload guitar samples in background on first interaction
  useEffect(() => {
    const handler = () => { preloadSamples(); window.removeEventListener('click', handler); };
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, []);

  const handleSelectModule = (module: Module) => {
    setActiveModule(module);
    setShowOverview(false);
  };

  const handleBackToOverview = () => {
    setShowOverview(true);
  };

  return (
    <div className="app-container">
      <Sidebar
        stages={stages}
        activeModuleId={activeModule?.id ?? null}
        onSelectModule={handleSelectModule}
        onShowOverview={handleBackToOverview}
        completedLessons={completedLessons}
        isComplete={isComplete}
      />
      <div className="main-content">
        {showOverview ? (
          <CurriculumOverview
            stages={stages}
            onSelectModule={handleSelectModule}
            completedLessons={completedLessons}
            isComplete={isComplete}
          />
        ) : (
          activeModule && (
            <ModuleView
              module={activeModule}
              onBack={handleBackToOverview}
              isComplete={isComplete}
              markComplete={markComplete}
            />
          )
        )}
      </div>
    </div>
  );
};

export default App;
