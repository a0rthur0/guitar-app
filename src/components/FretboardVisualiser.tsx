import React, { useState, useMemo } from 'react';
import { ScaleData, ScalePosition } from '../types';

// ─── Note Data ────────────────────────────────────────────────────────────────

const CHROMATIC = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const ENHARMONIC: Record<string, string> = {
  'C#': 'Db', 'D#': 'Eb', 'F#': 'Gb', 'G#': 'Ab', 'A#': 'Bb',
  'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#', 'Bb': 'A#',
};

// Open string notes: index 0 = low E string
const OPEN_STRING_NOTES = ['E', 'A', 'D', 'G', 'B', 'E'];

function getNoteAtFret(stringIndex: number, fret: number): string {
  const openNote = OPEN_STRING_NOTES[stringIndex];
  const openIndex = CHROMATIC.indexOf(openNote);
  return CHROMATIC[(openIndex + fret) % 12];
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface FretboardVisualizerProps {
  scaleData: ScaleData;
  activePositionIndex?: number;
  highlightedFrets?: [number, number][]; // [stringIndex, fret] for tab playback sync
  showNoteNames?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

const STRING_LABELS = ['E', 'A', 'D', 'G', 'B', 'e'];
const FRET_MARKERS = [3, 5, 7, 9, 12, 15, 17, 19, 21];
const DOUBLE_DOTS = [12];
const TOTAL_FRETS = 22; // 0 to 21

const FretboardVisualizer: React.FC<FretboardVisualizerProps> = ({
  scaleData,
  activePositionIndex,
  highlightedFrets = [],
  showNoteNames: initialShowNoteNames = false,
}) => {
  const [selectedPosition, setSelectedPosition] = useState<number>(
    activePositionIndex ?? 0
  );
  const [showNoteNames, setShowNoteNames] = useState(initialShowNoteNames);
  const [showAllPositions, setShowAllPositions] = useState(false);

  const position: ScalePosition = scaleData.positions[selectedPosition];

  // Build a lookup for highlighted notes in this position
  const noteSet = useMemo(() => {
    const set: Record<string, 'root' | 'scale' | 'highlighted'> = {};
    const positions = showAllPositions
      ? scaleData.positions.flatMap(p => p.notes)
      : position.notes;

    positions.forEach(([str, fret, isRoot]) => {
      set[`${str}-${fret}`] = isRoot ? 'root' : 'scale';
    });

    highlightedFrets.forEach(([str, fret]) => {
      set[`${str}-${fret}`] = 'highlighted';
    });

    return set;
  }, [position, scaleData, showAllPositions, highlightedFrets]);

  // Visible fret range: show 4 frets before and 2 after the position window
  const visStart = Math.max(0, position.startFret - 1);
  const visEnd = Math.min(TOTAL_FRETS - 1, position.endFret + 1);
  const visibleFrets = Array.from({ length: visEnd - visStart + 1 }, (_, i) => i + visStart);

  return (
    <div className="fretboard-wrapper">
      {/* Controls */}
      <div className="fretboard-controls">
        <div className="position-tabs">
          {scaleData.positions.map((pos, i) => (
            <button
              key={i}
              className={`pos-tab ${selectedPosition === i && !showAllPositions ? 'active' : ''}`}
              onClick={() => { setSelectedPosition(i); setShowAllPositions(false); }}
            >
              {pos.cagedShape ? `${pos.cagedShape}` : `P${i + 1}`}
            </button>
          ))}
          <button
            className={`pos-tab pos-tab-all ${showAllPositions ? 'active' : ''}`}
            onClick={() => setShowAllPositions(v => !v)}
          >
            ALL
          </button>
        </div>
        <div className="fretboard-toggles">
          <button
            className={`toggle-btn ${showNoteNames ? 'active' : ''}`}
            onClick={() => setShowNoteNames(v => !v)}
          >
            Notes
          </button>
        </div>
      </div>

      {/* Position Label */}
      {!showAllPositions && (
        <div className="position-label">
          <span className="caged-badge">{position.cagedShape || `P${selectedPosition + 1}`}</span>
          {position.label}
        </div>
      )}
      {showAllPositions && (
        <div className="position-label">
          <span className="caged-badge">ALL</span>
          Full neck — all {scaleData.positions.length} positions
        </div>
      )}

      {/* Fretboard */}
      <div className="fretboard-svg-wrap">
        <FretboardSVG
          visibleFrets={visibleFrets}
          noteSet={noteSet}
          showNoteNames={showNoteNames}
          scaleNotes={scaleData.notes}
        />
      </div>

      {/* Scale Notes Reference */}
      <div className="scale-notes-row">
        <span className="section-micro-label">Scale notes:</span>
        {scaleData.notes.map((note, i) => (
          <span
            key={i}
            className={`note-chip ${note === scaleData.root ? 'note-chip-root' : ''}`}
          >
            {note}
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── SVG Fretboard ────────────────────────────────────────────────────────────

interface FretboardSVGProps {
  visibleFrets: number[];
  noteSet: Record<string, 'root' | 'scale' | 'highlighted'>;
  showNoteNames: boolean;
  scaleNotes: string[];
}

const FretboardSVG: React.FC<FretboardSVGProps> = ({
  visibleFrets,
  noteSet,
  showNoteNames,
}) => {
  const STRING_COUNT = 6;
  const FRET_COUNT = visibleFrets.length;

  // Layout constants
  const LEFT_LABEL_W = 22;
  const RIGHT_LABEL_W = 0;
  const TOP_LABEL_H = 28;
  const BOTTOM_MARKER_H = 22;
  const FRET_W = 52;
  const STRING_H = 36;

  const W = LEFT_LABEL_W + FRET_COUNT * FRET_W + RIGHT_LABEL_W;
  const H = TOP_LABEL_H + STRING_COUNT * STRING_H + BOTTOM_MARKER_H;

  // String thicknesses (low E is thickest)
  const stringThickness = [2.2, 1.8, 1.5, 1.2, 1.0, 0.8];

  // Nut: if fret 0 is visible draw a thick vertical bar
  const hasNut = visibleFrets[0] === 0;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      style={{ display: 'block', maxHeight: 280 }}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background */}
      <rect x={LEFT_LABEL_W} y={TOP_LABEL_H} width={FRET_COUNT * FRET_W} height={STRING_COUNT * STRING_H} fill="#1c1408" rx={4} />

      {/* Fret wires */}
      {visibleFrets.map((fret, fi) => {
        const x = LEFT_LABEL_W + fi * FRET_W;
        const isNutPos = fret === 0 && fi === 0;
        return (
          <line
            key={`fret-${fi}`}
            x1={x} y1={TOP_LABEL_H}
            x2={x} y2={TOP_LABEL_H + STRING_COUNT * STRING_H}
            stroke={isNutPos && hasNut ? '#c8860a' : 'rgba(255,255,255,0.18)'}
            strokeWidth={isNutPos && hasNut ? 4 : 1.5}
          />
        );
      })}
      {/* Right edge */}
      <line
        x1={LEFT_LABEL_W + FRET_COUNT * FRET_W} y1={TOP_LABEL_H}
        x2={LEFT_LABEL_W + FRET_COUNT * FRET_W} y2={TOP_LABEL_H + STRING_COUNT * STRING_H}
        stroke="rgba(255,255,255,0.18)" strokeWidth={1.5}
      />

      {/* Fret position dot markers (inlays) */}
      {visibleFrets.map((fret, fi) => {
        if (!FRET_MARKERS.includes(fret)) return null;
        const x = LEFT_LABEL_W + fi * FRET_W + FRET_W / 2;
        const boardMidY = TOP_LABEL_H + STRING_COUNT * STRING_H / 2;
        if (DOUBLE_DOTS.includes(fret)) {
          return (
            <g key={`inlay-${fret}`}>
              <circle cx={x} cy={boardMidY - STRING_H} r={4} fill="rgba(255,255,255,0.12)" />
              <circle cx={x} cy={boardMidY + STRING_H} r={4} fill="rgba(255,255,255,0.12)" />
            </g>
          );
        }
        return <circle key={`inlay-${fret}`} cx={x} cy={boardMidY} r={4} fill="rgba(255,255,255,0.12)" />;
      })}

      {/* Strings */}
      {Array.from({ length: STRING_COUNT }, (_, si) => {
        const y = TOP_LABEL_H + si * STRING_H + STRING_H / 2;
        return (
          <line
            key={`string-${si}`}
            x1={LEFT_LABEL_W} y1={y}
            x2={LEFT_LABEL_W + FRET_COUNT * FRET_W} y2={y}
            stroke={`rgba(200,190,150,${0.45 + (STRING_COUNT - si) * 0.06})`}
            strokeWidth={stringThickness[si]}
          />
        );
      })}

      {/* String labels (left) */}
      {STRING_LABELS.map((label, si) => {
        const y = TOP_LABEL_H + si * STRING_H + STRING_H / 2;
        return (
          <text
            key={`slabel-${si}`}
            x={LEFT_LABEL_W - 5} y={y + 4}
            textAnchor="end"
            fontSize={10}
            fill="rgba(255,255,255,0.4)"
            fontFamily="'JetBrains Mono', monospace"
          >
            {label}
          </text>
        );
      })}

      {/* Fret number labels (bottom) */}
      {visibleFrets.map((fret, fi) => {
        const x = LEFT_LABEL_W + fi * FRET_W + FRET_W / 2;
        const y = TOP_LABEL_H + STRING_COUNT * STRING_H + 15;
        return (
          <text
            key={`flabel-${fi}`}
            x={x} y={y}
            textAnchor="middle"
            fontSize={10}
            fill="rgba(255,255,255,0.35)"
            fontFamily="'JetBrains Mono', monospace"
          >
            {fret}
          </text>
        );
      })}

      {/* Note dots */}
      {Array.from({ length: STRING_COUNT }, (_, si) =>
        visibleFrets.map((fret, fi) => {
          const key = `${si}-${fret}`;
          const noteType = noteSet[key];
          if (!noteType) return null;

          // For open string (fret 0), dot sits just before fret wire
          const cx = fret === 0
            ? LEFT_LABEL_W + 8
            : LEFT_LABEL_W + fi * FRET_W + FRET_W / 2;
          const cy = TOP_LABEL_H + si * STRING_H + STRING_H / 2;

          const noteName = getNoteAtFret(si, fret);

          const isHighlighted = noteType === 'highlighted';
          const isRoot = noteType === 'root';

          const fillColor = isHighlighted
            ? '#ffffff'
            : isRoot
              ? '#c8860a'
              : '#2a5cbf';

          const ringColor = isRoot ? 'rgba(200,134,10,0.4)' : 'rgba(42,92,191,0.3)';

          return (
            <g key={key}>
              {/* Glow ring */}
              {(isRoot || isHighlighted) && (
                <circle cx={cx} cy={cy} r={13} fill={ringColor} />
              )}
              {/* Main dot */}
              <circle
                cx={cx} cy={cy} r={11}
                fill={fillColor}
                stroke={isRoot ? '#e8a020' : isHighlighted ? '#fff' : '#4a7de8'}
                strokeWidth={1.5}
              />
              {/* Note name or indicator */}
              {showNoteNames ? (
                <text
                  x={cx} y={cy + 4}
                  textAnchor="middle"
                  fontSize={noteName.length > 1 ? 7 : 9}
                  fontWeight="700"
                  fill={isRoot ? '#000' : '#fff'}
                  fontFamily="'JetBrains Mono', monospace"
                >
                  {noteName}
                </text>
              ) : isRoot ? (
                <circle cx={cx} cy={cy} r={3} fill="#000" opacity={0.6} />
              ) : null}
            </g>
          );
        })
      )}

      {/* Fret range label top */}
      {visibleFrets.map((fret, fi) => {
        if (!DOUBLE_DOTS.includes(fret)) return null;
        const x = LEFT_LABEL_W + fi * FRET_W + FRET_W / 2;
        return (
          <text
            key={`octave-${fret}`}
            x={x} y={TOP_LABEL_H - 8}
            textAnchor="middle"
            fontSize={9}
            fill="rgba(200,134,10,0.7)"
            fontFamily="'JetBrains Mono', monospace"
          >
            XII
          </text>
        );
      })}
    </svg>
  );
};

export default FretboardVisualizer;
