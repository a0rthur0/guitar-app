import React, { useState } from 'react';
import { Module, StageDefinition } from '../types';
import { useProgress } from '../hooks/useProgress';

interface SidebarProps {
  stages: StageDefinition[];
  activeModuleId: string | null;
  onSelectModule: (module: Module) => void;
  onShowOverview: () => void;
}

const STAGE_ICONS: Record<string, string> = {
  foundations: '🎸',
  rhythm: '🥁',
  'major-scale': '📐',
  pentatonic: '⚡',
  licks: '🔥',
  improvisation: '🎭',
};

const Sidebar: React.FC<SidebarProps> = ({ stages, activeModuleId, onSelectModule, onShowOverview }) => {
  const { isComplete, completedLessons } = useProgress();
  const [collapsedStages, setCollapsedStages] = useState<Set<string>>(new Set());

  function toggleStage(stageId: string) {
    setCollapsedStages(prev => {
      const next = new Set(prev);
      next.has(stageId) ? next.delete(stageId) : next.add(stageId);
      return next;
    });
  }

  function moduleProgress(module: Module) {
    const done = module.lessons.filter(l => isComplete(l.id)).length;
    return { done, total: module.lessons.length };
  }

  const totalLessons = stages.flatMap(s => s.modules).flatMap(m => m.lessons).length;
  const overallPct = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;

  return (
    <aside className="sidebar-new">
      {/* Brand */}
      <div className="sidebar-brand" onClick={onShowOverview}>
        <span className="sidebar-brand-icon">🎸</span>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">GuitarPath</span>
          <span className="sidebar-brand-tagline">Your learning journey</span>
        </div>
      </div>

      {/* Overall progress */}
      <div className="sidebar-overall-progress">
        <div className="sidebar-progress-track">
          <div className="sidebar-progress-fill" style={{ width: `${overallPct}%` }} />
        </div>
        <span className="sidebar-progress-label">{completedLessons.length} / {totalLessons} lessons</span>
      </div>

      {/* Stage navigation */}
      <nav className="sidebar-nav">
        {stages.map((stage, si) => {
          const collapsed = collapsedStages.has(stage.id);
          const stageDone = stage.modules.flatMap(m => m.lessons).filter(l => isComplete(l.id)).length;
          const stageTotal = stage.modules.flatMap(m => m.lessons).length;
          const hasActiveModule = stage.modules.some(m => m.id === activeModuleId);

          return (
            <div key={stage.id} className={`sidebar-stage ${hasActiveModule ? 'sidebar-stage-active' : ''}`}>
              {/* Stage header */}
              <button
                className="sidebar-stage-header"
                onClick={() => toggleStage(stage.id)}
                style={{ '--stage-color': stage.color } as React.CSSProperties}
              >
                <span className="sidebar-stage-icon">{STAGE_ICONS[stage.id] ?? '♪'}</span>
                <span className="sidebar-stage-title">{stage.title}</span>
                <span className="sidebar-stage-count">{stageDone}/{stageTotal}</span>
                <span className="sidebar-stage-chevron">{collapsed ? '▸' : '▾'}</span>
              </button>

              {/* Modules */}
              {!collapsed && (
                <div className="sidebar-modules">
                  {stage.modules.map(module => {
                    const prog = moduleProgress(module);
                    const isActive = module.id === activeModuleId;
                    const allDone = prog.done === prog.total && prog.total > 0;

                    return (
                      <button
                        key={module.id}
                        className={`sidebar-module ${isActive ? 'sidebar-module-active' : ''} ${allDone ? 'sidebar-module-done' : ''}`}
                        onClick={() => onSelectModule(module)}
                        style={{ '--stage-color': stage.color } as React.CSSProperties}
                      >
                        <span className="sidebar-module-icon">
                          {allDone ? '✓' : module.icon}
                        </span>
                        <span className="sidebar-module-title">{module.title}</span>
                        <span className="sidebar-module-progress">
                          {prog.done}/{prog.total}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-stat">
          <span className="sidebar-footer-number" style={{ color: '#c8860a' }}>{overallPct}%</span>
          <span className="sidebar-footer-text">overall progress</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
