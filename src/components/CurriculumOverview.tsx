import React from 'react';
import { Module, StageDefinition } from '../types';
import { useProgress } from '../hooks/useProgress';

interface CurriculumOverviewProps {
  stages: StageDefinition[];
  onSelectModule: (module: Module) => void;
}

const DIFFICULTY_LABEL: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

const CurriculumOverview: React.FC<CurriculumOverviewProps> = ({ stages, onSelectModule }) => {
  const { isComplete, completedLessons } = useProgress();

  function moduleProgress(module: Module) {
    const done = module.lessons.filter(l => isComplete(l.id)).length;
    return { done, total: module.lessons.length, pct: module.lessons.length > 0 ? (done / module.lessons.length) * 100 : 0 };
  }

  function isStageUnlocked(stage: StageDefinition, allStages: StageDefinition[]): boolean {
    if (!stage.prerequisites || stage.prerequisites.length === 0) return true;
    return stage.prerequisites.every(prereqId => {
      const prereqStage = allStages.find(s => s.id === prereqId);
      if (!prereqStage) return false;
      // Unlocked if at least one module in prereq stage has been started
      return prereqStage.modules.some(m => moduleProgress(m).done > 0);
    });
  }

  const totalLessons = stages.flatMap(s => s.modules).flatMap(m => m.lessons).length;
  const completedTotal = completedLessons.length;
  const overallPct = totalLessons > 0 ? (completedTotal / totalLessons) * 100 : 0;

  return (
    <div className="overview-page">
      {/* Hero */}
      <div className="overview-hero">
        <div className="overview-hero-content">
          <div className="overview-eyebrow">Your Learning Path</div>
          <h1 className="overview-title">Guitar Mastery<br /><em>Step by Step</em></h1>
          <p className="overview-tagline">
            From your first chord to free improvisation — a complete path built by a teacher, designed for real progress.
          </p>
          <div className="overview-stats">
            <div className="stat-pill">
              <span className="stat-number">{stages.flatMap(s => s.modules).length}</span>
              <span className="stat-label">Modules</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-pill">
              <span className="stat-number">{totalLessons}</span>
              <span className="stat-label">Lessons</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-pill">
              <span className="stat-number">6</span>
              <span className="stat-label">Stages</span>
            </div>
          </div>
        </div>

        {/* Overall progress ring */}
        <div className="overview-progress-ring-wrap">
          <ProgressRing pct={overallPct} size={120} stroke={8} color="#c8860a" />
          <div className="overview-progress-ring-label">
            <span className="ring-pct">{Math.round(overallPct)}%</span>
            <span className="ring-text">complete</span>
          </div>
        </div>
      </div>

      {/* Stages */}
      {stages.map((stage, si) => {
        const unlocked = isStageUnlocked(stage, stages);
        const stageDone = stage.modules.flatMap(m => m.lessons).filter(l => isComplete(l.id)).length;
        const stageTotal = stage.modules.flatMap(m => m.lessons).length;
        const stagePct = stageTotal > 0 ? (stageDone / stageTotal) * 100 : 0;

        return (
          <div key={stage.id} className={`stage-section ${unlocked ? '' : 'stage-locked'}`}>
            {/* Stage header */}
            <div className="stage-header">
              <div className="stage-header-left">
                <div className="stage-number">
                  <span>{si + 1}</span>
                </div>
                <div>
                  <div className="stage-title" style={{ color: stage.color }}>{stage.title}</div>
                  <div className="stage-tagline">{stage.tagline}</div>
                </div>
              </div>
              <div className="stage-header-right">
                {!unlocked && (
                  <div className="lock-badge">
                    <LockIcon />
                    <span>Complete a previous stage to unlock</span>
                  </div>
                )}
                {unlocked && stageTotal > 0 && (
                  <div className="stage-progress-pill">
                    <div className="stage-progress-bar-track">
                      <div
                        className="stage-progress-bar-fill"
                        style={{ width: `${stagePct}%`, background: stage.color }}
                      />
                    </div>
                    <span className="stage-progress-label" style={{ color: stage.color }}>
                      {stageDone}/{stageTotal}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Module cards */}
            <div className="module-card-grid">
              {stage.modules.map(module => {
                const prog = moduleProgress(module);
                const started = prog.done > 0;

                return (
                  <div
                    key={module.id}
                    className={`module-card ${unlocked ? 'module-card-unlocked' : 'module-card-locked'} ${started ? 'module-card-started' : ''}`}
                    onClick={() => unlocked && onSelectModule(module)}
                    style={{ '--stage-color': stage.color } as React.CSSProperties}
                  >
                    {/* Top */}
                    <div className="module-card-top">
                      <span className="module-card-icon">{module.icon}</span>
                      <div className="module-card-tags">
                        <span className="module-card-difficulty">{DIFFICULTY_LABEL[module.difficulty]}</span>
                        <span className="module-card-time">{module.estimatedMinutes}m</span>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="module-card-title">{module.title}</div>
                    <div className="module-card-subtitle">{module.subtitle}</div>

                    {/* Progress */}
                    <div className="module-card-footer">
                      <div className="module-card-progress-track">
                        <div
                          className="module-card-progress-fill"
                          style={{ width: `${prog.pct}%`, background: stage.color }}
                        />
                      </div>
                      <span className="module-card-progress-label">
                        {prog.done}/{prog.total} lessons
                      </span>
                    </div>

                    {/* Unlock overlay */}
                    {!unlocked && (
                      <div className="module-card-lock-overlay">
                        <LockIcon />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── Progress Ring SVG ────────────────────────────────────────────────────────

interface ProgressRingProps {
  pct: number;
  size: number;
  stroke: number;
  color: string;
}

const ProgressRing: React.FC<ProgressRingProps> = ({ pct, size, stroke, color }) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
    </svg>
  );
};

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export default CurriculumOverview;
