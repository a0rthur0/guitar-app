import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TabData, TabBeat } from '../types';
import { scheduleTab, ScheduledSequence } from '../utils/audioEngine';

// ─── Constants ────────────────────────────────────────────────────────────────

// Display order: high-e (index 5) at top → low-E (index 0) at bottom
const STRING_ROWS: { label: string; dataIdx: number }[] = [
  { label: 'e', dataIdx: 5 },
  { label: 'B', dataIdx: 4 },
  { label: 'G', dataIdx: 3 },
  { label: 'D', dataIdx: 2 },
  { label: 'A', dataIdx: 1 },
  { label: 'E', dataIdx: 0 },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fretDisplay(val: number | 'x' | null): string {
  if (val === null)              return '─';
  if (val === 'x' || val === -1) return '✕';
  return String(val);
}

function isPlayed(val: number | 'x' | null): boolean {
  return typeof val === 'number' && val >= 0;
}

function techniqueSymbol(t: TabBeat['technique']): string {
  switch (t) {
    case 'bend':       return 'b';
    case 'slide-up':   return '/';
    case 'slide-down': return '\\';
    case 'hammer-on':  return 'h';
    case 'pull-off':   return 'p';
    case 'vibrato':    return '~';
    default:           return '';
  }
}

// ─── Component ────────────────────────────────────────────────────────────────

interface TabPlayerProps {
  data: TabData;
  label?: string;
  onBeatChange?: (beat: number, frets: [number, number][]) => void;
}

const TabPlayer: React.FC<TabPlayerProps> = ({ data, label, onBeatChange }) => {
  const [playing, setPlaying]         = useState(false);
  const [currentBeat, setCurrentBeat] = useState(-1);
  const [bpm, setBpm]                 = useState(data.bpm);
  const seqRef = useRef<ScheduledSequence | null>(null);

  const stop = useCallback(() => {
    seqRef.current?.cancel();
    seqRef.current = null;
    setPlaying(false);
    setCurrentBeat(-1);
  }, []);

  const play = useCallback(() => {
    stop();
    setPlaying(true);

    seqRef.current = scheduleTab(
      data.beats,
      bpm,
      // visual beat callback
      (beatIdx, frets) => {
        setCurrentBeat(beatIdx);
        onBeatChange?.(beatIdx, frets);
      },
      // done callback
      () => {
        setPlaying(false);
        setCurrentBeat(-1);
      },
    );
  }, [bpm, data, stop, onBeatChange]);

  // Cleanup on unmount
  useEffect(() => () => stop(), [stop]);

  // ── Render ────────────────────────────────────────────────────────────────

  const beats = data.beats;

  return (
    <div className="tab-player">
      {label && <div className="tab-player-label">{label}</div>}

      {/* ── Tab Grid ── */}
      <div className="tab-grid-wrap">
        <div className="tab-grid">
          {STRING_ROWS.map(({ label: strLabel, dataIdx }) => (
            <div key={dataIdx} className="tab-row">
              <span className="tab-row-name">{strLabel}</span>

              {beats.map((beat, bi) => {
                const val    = beat.strings[dataIdx];
                const active = bi === currentBeat;
                const played = isPlayed(val);
                const sym    = played ? techniqueSymbol(beat.technique) : '';
                const text   = fretDisplay(val) + sym;

                return (
                  <span
                    key={bi}
                    className={[
                      'tab-cell',
                      active  ? 'tab-cell-active' : '',
                      played  ? 'tab-cell-note'   : 'tab-cell-rest',
                      (val === 'x' || (val as number) === -1) ? 'tab-cell-muted' : '',
                    ].filter(Boolean).join(' ')}
                  >
                    {text}
                  </span>
                );
              })}

              <span className="tab-bar">|</span>
            </div>
          ))}

          {/* ▾ cursor row */}
          <div className="tab-row tab-cursor-row">
            <span className="tab-row-name" />
            {beats.map((_, bi) => (
              <span
                key={bi}
                className={`tab-cell tab-cell-cursor ${bi === currentBeat ? 'active' : ''}`}
              >
                {bi === currentBeat ? '▾' : ''}
              </span>
            ))}
            <span className="tab-bar" />
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="tab-controls">
        <div className="tab-transport">
          {!playing ? (
            <button className="transport-btn play-btn" onClick={play} title="Play">
              <PlayIcon />
            </button>
          ) : (
            <button className="transport-btn stop-btn" onClick={stop} title="Stop">
              <StopIcon />
            </button>
          )}
          <button
            className="transport-btn"
            onClick={stop}
            disabled={currentBeat === -1}
            title="Reset"
          >
            <ResetIcon />
          </button>
        </div>

        <div className="bpm-control">
          <label className="bpm-label">BPM</label>
          <input
            type="range" min={40} max={200} step={5}
            value={bpm}
            onChange={e => { stop(); setBpm(Number(e.target.value)); }}
            className="bpm-slider"
          />
          <span className="bpm-value">{bpm}</span>
        </div>

        {beats[currentBeat]?.technique && beats[currentBeat].technique !== 'normal' && (
          <span className="technique-badge">
            {beats[currentBeat].technique!.replace('-', ' ').toUpperCase()}
          </span>
        )}
      </div>
    </div>
  );
};

// ─── Icons ────────────────────────────────────────────────────────────────────

const PlayIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <polygon points="1,0 12,6 1,12" />
  </svg>
);
const StopIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <rect x="1" y="1" width="10" height="10" rx="2" />
  </svg>
);
const ResetIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M6 1.5a4.5 4.5 0 1 0 3.9 2.25" />
    <polyline points="10,1 10,4 7,4" />
  </svg>
);

export default TabPlayer;
