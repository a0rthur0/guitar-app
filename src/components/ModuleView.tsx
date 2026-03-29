import React, { useState, useCallback } from 'react';
import { Module, Lesson, LessonContentBlock, TabData, ScaleData } from '../types';
import TabPlayer from './TabPlayer';
import TabViewer from './TabViewer';
import ChordDiagram from './ChordDiagram';
import FretboardVisualizer from './FretboardVisualiser';

interface ModuleViewProps {
  module: Module;
  onBack: () => void;
  isComplete: (lessonId: string) => boolean;
  markComplete: (lessonId: string) => void;
}

// ─── Content Block Renderer ───────────────────────────────────────────────────

interface BlockRendererProps {
  block: LessonContentBlock;
}

function renderMarkdown(text: string): React.ReactNode {
  // Very minimal: handle **bold** and \n as line breaks
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    // Handle \n
    const lines = part.split('\n');
    return lines.map((line, j) => (
      <React.Fragment key={`${i}-${j}`}>
        {line}
        {j < lines.length - 1 && <br />}
      </React.Fragment>
    ));
  });
}

const ContentBlock: React.FC<BlockRendererProps> = ({ block }) => {
  switch (block.type) {
    case 'text':
      return <p className="content-text">{renderMarkdown(block.body)}</p>;

    case 'tip':
      return (
        <div className="content-tip">
          <span className="content-tip-icon">💡</span>
          <p>{renderMarkdown(block.body)}</p>
        </div>
      );

    case 'callout':
      return (
        <div className={`content-callout callout-${block.label.toLowerCase().replace(/[^a-z]/g, '-')}`}>
          <span className="callout-label">{block.label}</span>
          <p>{renderMarkdown(block.body)}</p>
        </div>
      );

    case 'tab':
      return (
        <div className="content-tab-block">
          <TabPlayer data={block.data} label={block.label} />
        </div>
      );

    case 'chord':
      return (
        <div className="content-chord-block">
          <ChordDiagram chord={block.data} />
        </div>
      );

    case 'chordGroup':
      return (
        <div className="content-chord-group">
          {block.label && <span className="section-label">{block.label}</span>}
          <div className="chord-group-row">
            {block.chords.map((chord, i) => (
              <ChordDiagram key={i} chord={chord} />
            ))}
          </div>
        </div>
      );

    case 'scale':
      return (
        <div className="content-scale-block">
          {block.label && <span className="section-label">{block.label}</span>}
          <FretboardVisualizer scaleData={block.data} />
        </div>
      );

    case 'gtpTab':
      return (
        <div className="content-gtptab-block">
          <TabViewer
            file={block.file}
            trackIndex={block.trackIndex}
            measureStart={block.measureStart}
            measureEnd={block.measureEnd}
            label={block.label}
          />
        </div>
      );

    case 'lick': {
      const [syncedFrets, setSyncedFrets] = useState<[number, number][]>([]);
      const handleBeatChange = useCallback((_beat: number, frets: [number, number][]) => {
        setSyncedFrets(frets);
      }, []);

      return (
        <div className="content-lick-block">
          <div className="lick-header">
            <span className="lick-label">{block.label}</span>
            {block.style && <span className="lick-style-badge">{block.style}</span>}
          </div>
          <TabPlayer data={block.tab} onBeatChange={handleBeatChange} />
          {block.scale && (
            <div className="lick-fretboard">
              <span className="section-label">Fretboard Position</span>
              <FretboardVisualizer
                scaleData={block.scale}
                highlightedFrets={syncedFrets}
              />
            </div>
          )}
        </div>
      );
    }

    default:
      return null;
  }
};

// ─── Lesson Card ──────────────────────────────────────────────────────────────

interface LessonCardProps {
  lesson: Lesson;
  index: number;
  isCompleted: boolean;
  onComplete: (id: string) => void;
}

const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: '#4a9eff',
  intermediate: '#c8860a',
  advanced: '#ff6b6b',
};

const LessonCard: React.FC<LessonCardProps> = ({ lesson, index, isCompleted, onComplete }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`lesson-card-new ${expanded ? 'expanded' : ''} ${isCompleted ? 'completed' : ''}`}>
      {/* Header */}
      <div className="lesson-card-header" onClick={() => setExpanded(v => !v)}>
        <div className="lesson-card-left">
          <div className={`lesson-index ${isCompleted ? 'lesson-index-done' : ''}`}>
            {isCompleted ? '✓' : index + 1}
          </div>
          <div className="lesson-card-meta">
            <div className="lesson-card-title">{lesson.title}</div>
            {lesson.subtitle && <div className="lesson-card-subtitle">{lesson.subtitle}</div>}
          </div>
        </div>
        <div className="lesson-card-right">
          <span
            className="difficulty-tag"
            style={{ color: DIFFICULTY_COLORS[lesson.difficulty], borderColor: `${DIFFICULTY_COLORS[lesson.difficulty]}44` }}
          >
            {lesson.difficulty}
          </span>
          <span className="lesson-time">{lesson.estimatedMinutes}m</span>
          <span className="expand-chevron">{expanded ? '▾' : '▸'}</span>
        </div>
      </div>

      {/* Content */}
      {expanded && (
        <div className="lesson-card-body">
          {/* Content blocks */}
          {lesson.content.map((block, i) => (
            <ContentBlock key={i} block={block} />
          ))}

          {/* Practice Goal */}
          <div className="practice-goal-box">
            <span className="practice-goal-label">PRACTICE GOAL</span>
            <p className="practice-goal-text">{lesson.practiceGoal}</p>
          </div>

          {/* Mark Complete */}
          <button
            className={`btn-complete ${isCompleted ? 'btn-complete-done' : ''}`}
            onClick={() => !isCompleted && onComplete(lesson.id)}
            disabled={isCompleted}
          >
            {isCompleted ? '✓ Completed' : 'Mark as Complete'}
          </button>
        </div>
      )}
    </div>
  );
};

// ─── Module View ──────────────────────────────────────────────────────────────

const STAGE_COLORS: Record<string, string> = {
  foundations: '#4a9eff',
  rhythm: '#ff6b6b',
  'major-scale': '#ffd93d',
  pentatonic: '#c8860a',
  licks: '#6bcb77',
  improvisation: '#c77dff',
};

const STAGE_LABELS: Record<string, string> = {
  foundations: 'Foundations',
  rhythm: 'Rhythm & Chords',
  'major-scale': 'Major Scale',
  pentatonic: 'Pentatonic & Blues',
  licks: 'Licks Library',
  improvisation: 'Improvisation',
};

const ModuleView: React.FC<ModuleViewProps> = ({ module, onBack, isComplete, markComplete }) => {

  const completedCount = module.lessons.filter(l => isComplete(l.id)).length;
  const progressPct = module.lessons.length > 0
    ? (completedCount / module.lessons.length) * 100
    : 0;

  const stageColor = STAGE_COLORS[module.stage] ?? '#c8860a';

  return (
    <div className="module-view-new">
      {/* Back button */}
      <button className="btn-back" onClick={onBack}>
        <span className="btn-back-arrow">←</span>
        Back to Curriculum
      </button>

      {/* Module header */}
      <div className="module-view-header">
        <div className="module-view-header-top">
          <span
            className="stage-badge"
            style={{ color: stageColor, borderColor: `${stageColor}44`, background: `${stageColor}12` }}
          >
            {STAGE_LABELS[module.stage] ?? module.stage}
          </span>
          <span className="module-view-time">{module.estimatedMinutes} min</span>
        </div>

        <div className="module-view-title-row">
          <span className="module-view-icon">{module.icon}</span>
          <div>
            <h1 className="module-view-title">{module.title}</h1>
            <p className="module-view-subtitle">{module.subtitle}</p>
          </div>
        </div>

        <p className="module-view-description">{module.description}</p>

        {/* Progress bar */}
        <div className="module-view-progress">
          <div className="module-view-progress-track">
            <div
              className="module-view-progress-fill"
              style={{ width: `${progressPct}%`, background: stageColor }}
            />
          </div>
          <span className="module-view-progress-label">
            {completedCount} / {module.lessons.length} lessons complete
          </span>
        </div>
      </div>

      {/* Lessons */}
      <div className="lessons-list">
        {module.lessons.map((lesson, i) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            index={i}
            isCompleted={isComplete(lesson.id)}
            onComplete={markComplete}
          />
        ))}
      </div>
    </div>
  );
};

export default ModuleView;
