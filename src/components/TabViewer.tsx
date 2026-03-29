import React, { useEffect, useRef, useState } from 'react';
import { AlphaTabApi, Settings, StaveProfile, LayoutMode } from '@coderline/alphatab';
import type { synth, model } from '@coderline/alphatab';

// ─── Types ────────────────────────────────────────────────────────────────────

interface TabViewerProps {
  /** Path relative to public root, e.g. "tabs/Delta Sleep/Delta Sleep-Hotel 24-10-30-2023.gp" */
  file: string;
  /** 0-indexed track. Default 0 (first guitar). */
  trackIndex?: number;
  /** First measure to display, 1-indexed */
  measureStart: number;
  /** Last measure to display, 1-indexed */
  measureEnd: number;
  /** Displayed above the tab: song title + concept this passage demonstrates */
  label: string;
}

type PlayState = 'stopped' | 'playing' | 'paused';

// ─── Component ────────────────────────────────────────────────────────────────

const TabViewer: React.FC<TabViewerProps> = ({
  file,
  trackIndex = 0,
  measureStart,
  measureEnd,
  label,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<AlphaTabApi | null>(null);
  const [playState, setPlayState] = useState<PlayState>('stopped');
  const [tempo, setTempo] = useState<number>(120);
  const [masterTempo, setMasterTempo] = useState<number>(120);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ── Init alphaTab ──────────────────────────────────────────────────────────

  useEffect(() => {
    if (!containerRef.current) return;

    setLoading(true);
    setError(null);
    setPlayState('stopped');

    const settings = new Settings();

    // Display: both standard notation and tablature
    settings.display.staveProfile = StaveProfile.ScoreTab;
    settings.display.layoutMode = LayoutMode.Page;
    settings.display.scale = 0.85;

    // Restrict to the requested measure range (1-indexed)
    settings.display.startBar = measureStart;
    settings.display.barCount = measureEnd - measureStart + 1;

    // Player / audio
    settings.player.enablePlayer = true;
    settings.player.enableCursor = true;
    settings.player.enableAnimatedBeatCursor = true;
    settings.player.soundFont = '/soundfont/sonivox.sf2';

    const api = new AlphaTabApi(containerRef.current, settings);
    apiRef.current = api;

    // ── Events ──────────────────────────────────────────────────────────────

    api.scoreLoaded.on((score: model.Score) => {
      setLoading(false);
      // Capture original BPM from first master bar
      const firstBar = score.masterBars[0];
      const bpm = (firstBar?.tempoAutomations?.length ?? 0) > 0
        ? Math.round(firstBar.tempoAutomations[0].value)
        : score.tempo;
      setMasterTempo(bpm);
      setTempo(bpm);
    });

    api.error.on((e: Error) => {
      setLoading(false);
      setError(`Failed to load tab: ${e.message}`);
    });

    api.playerStateChanged.on((e: synth.PlayerStateChangedEventArgs) => {
      if (e.stopped) {
        setPlayState('stopped');
      } else if (e.state === 1 /* Playing */) {
        setPlayState('playing');
      } else {
        setPlayState('paused');
      }
    });

    api.playerFinished.on(() => {
      setPlayState('stopped');
    });

    // Load the file — second arg is array of track indexes to render
    api.load(`/${file}`, [trackIndex]);

    return () => {
      api.destroy();
      apiRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file, trackIndex, measureStart, measureEnd]);

  // ── Sync tempo ─────────────────────────────────────────────────────────────

  useEffect(() => {
    if (!apiRef.current || masterTempo === 0) return;
    apiRef.current.playbackSpeed = tempo / masterTempo;
  }, [tempo, masterTempo]);

  // ── Transport controls ─────────────────────────────────────────────────────

  const handlePlayPause = () => {
    if (!apiRef.current) return;
    if (playState === 'playing') {
      apiRef.current.pause();
    } else {
      apiRef.current.play();
    }
  };

  const handleStop = () => {
    if (!apiRef.current) return;
    apiRef.current.stop();
    setPlayState('stopped');
  };

  // ─── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="tab-viewer">
      {/* Label bar */}
      <div className="tab-viewer-header">
        <span className="tab-viewer-label">{label}</span>
        <span className="tab-viewer-measures">mm. {measureStart}–{measureEnd}</span>
      </div>

      {/* Loading / error states */}
      {loading && (
        <div className="tab-viewer-loading">
          <span className="tab-viewer-spinner" />
          Loading notation…
        </div>
      )}
      {error && (
        <div className="tab-viewer-error">{error}</div>
      )}

      {/* alphaTab render target — always mounted so alphaTab can attach */}
      <div
        ref={containerRef}
        className="tab-viewer-canvas"
        style={{ visibility: loading || error ? 'hidden' : 'visible', height: loading || error ? 0 : 'auto' }}
      />

      {/* Controls — shown once loaded */}
      {!loading && !error && (
        <div className="tab-viewer-controls">
          <button
            className={`tab-viewer-btn ${playState === 'playing' ? 'tab-viewer-btn--pause' : 'tab-viewer-btn--play'}`}
            onClick={handlePlayPause}
            title={playState === 'playing' ? 'Pause' : 'Play'}
          >
            {playState === 'playing' ? <PauseIcon /> : <PlayIcon />}
          </button>

          <button
            className="tab-viewer-btn tab-viewer-btn--stop"
            onClick={handleStop}
            disabled={playState === 'stopped'}
            title="Stop / Reset"
          >
            <StopIcon />
          </button>

          <div className="tab-viewer-tempo">
            <span className="tab-viewer-tempo-label">BPM</span>
            <input
              type="range"
              min={20}
              max={300}
              step={5}
              value={tempo}
              onChange={e => setTempo(Number(e.target.value))}
              className="tab-viewer-tempo-slider"
            />
            <span className="tab-viewer-tempo-value">{tempo}</span>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Icons ────────────────────────────────────────────────────────────────────

const PlayIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <polygon points="1,0 12,6 1,12" />
  </svg>
);

const PauseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <rect x="1" y="0" width="4" height="12" rx="1" />
    <rect x="7" y="0" width="4" height="12" rx="1" />
  </svg>
);

const StopIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <rect x="1" y="1" width="10" height="10" rx="2" />
  </svg>
);

export default TabViewer;
