import { TabBeat } from '../types';

// ─── AudioContext ─────────────────────────────────────────────────────────────

let ctx: AudioContext | null = null;

export function getCtx(): AudioContext {
  if (!ctx) {
    ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// ─── Active node tracking — for instant stop ─────────────────────────────────
// Every source + gain pair we create gets registered here.
// stopAllNotes() disconnects and stops them all immediately.

interface ActiveNote {
  source: AudioBufferSourceNode;
  gain: GainNode;
}

const activeNotes = new Set<ActiveNote>();

export function stopAllNotes(): void {
  const ac = getCtx();
  const now = ac.currentTime;
  for (const note of activeNotes) {
    try {
      // Fast fade-out to avoid a click (3ms)
      note.gain.gain.cancelScheduledValues(now);
      note.gain.gain.setValueAtTime(note.gain.gain.value, now);
      note.gain.gain.linearRampToValueAtTime(0, now + 0.003);
      note.source.stop(now + 0.004);
    } catch {
      // already stopped — ignore
    }
  }
  activeNotes.clear();
}

// ─── Sample Map ───────────────────────────────────────────────────────────────

const SAMPLE_MAP: { midi: number; file: string }[] = [
  { midi: 40, file: 'E2.mp3' },
  { midi: 45, file: 'A2.mp3' },
  { midi: 48, file: 'C3.mp3' },
  { midi: 57, file: 'A3.mp3' },
  { midi: 60, file: 'C4.mp3' },
  { midi: 69, file: 'A4.mp3' },
  { midi: 72, file: 'C5.mp3' },
  { midi: 81, file: 'A5.mp3' },
  { midi: 84, file: 'C6.mp3' },
];

const SAMPLES_BASE = '/samples/guitar-electric/';

// ─── Buffer Cache ─────────────────────────────────────────────────────────────

const bufferCache = new Map<string, AudioBuffer>();
const loadingPromises = new Map<string, Promise<AudioBuffer>>();

async function loadBuffer(file: string): Promise<AudioBuffer> {
  if (bufferCache.has(file)) return bufferCache.get(file)!;
  if (loadingPromises.has(file)) return loadingPromises.get(file)!;

  const promise = (async () => {
    const ac = getCtx();
    const response = await fetch(SAMPLES_BASE + file);
    const arrayBuffer = await response.arrayBuffer();
    const audioBuffer = await ac.decodeAudioData(arrayBuffer);
    bufferCache.set(file, audioBuffer);
    return audioBuffer;
  })();

  loadingPromises.set(file, promise);
  return promise;
}

export function preloadSamples(): void {
  for (const { file } of SAMPLE_MAP) {
    loadBuffer(file).catch(() => {});
  }
}

// ─── Nearest sample + playback rate ──────────────────────────────────────────

function nearestSample(targetMidi: number): { file: string; baseMidi: number } {
  let best = SAMPLE_MAP[0];
  let bestDist = Math.abs(targetMidi - best.midi);
  for (const entry of SAMPLE_MAP) {
    const dist = Math.abs(targetMidi - entry.midi);
    if (dist < bestDist) { bestDist = dist; best = entry; }
  }
  return { file: best.file, baseMidi: best.midi };
}

function calcPlaybackRate(targetMidi: number, baseMidi: number): number {
  return Math.pow(2, (targetMidi - baseMidi) / 12);
}

// ─── Master compressor ────────────────────────────────────────────────────────

let compressor: DynamicsCompressorNode | null = null;
function getMaster(): DynamicsCompressorNode {
  const ac = getCtx();
  if (!compressor) {
    compressor = ac.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value      = 6;
    compressor.ratio.value     = 4;
    compressor.attack.value    = 0.003;
    compressor.release.value   = 0.25;
    compressor.connect(ac.destination);
  }
  return compressor;
}

// ─── Play a single note ───────────────────────────────────────────────────────

export async function playGuitarNote(
  midi: number,
  technique: TabBeat['technique'] = 'normal',
  noteDurationSec = 0.6,
  startTime?: number,
): Promise<void> {
  const ac = getCtx();
  const t0 = startTime ?? ac.currentTime;

  // If startTime is in the past (e.g. called after stopAllNotes), skip
  if (t0 < ac.currentTime - 0.01) return;

  const { file, baseMidi } = nearestSample(midi);
  let buffer: AudioBuffer;
  try {
    buffer = await loadBuffer(file);
  } catch {
    return;
  }

  // After an async gap, check if we've been stopped
  if (t0 < ac.currentTime - 0.05) return;

  const naturalSustain = technique === 'vibrato' ? 2.0
                       : technique === 'bend'    ? 1.6
                       : 1.2;
  const sustainTime = Math.min(naturalSustain, noteDurationSec * 0.90);
  const stopTime    = t0 + sustainTime + 0.05;

  const gainNode = ac.createGain();
  gainNode.gain.setValueAtTime(0, t0);
  gainNode.gain.linearRampToValueAtTime(0.85, t0 + 0.004);
  gainNode.gain.exponentialRampToValueAtTime(0.001, t0 + sustainTime);
  gainNode.connect(getMaster());

  const source = ac.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = calcPlaybackRate(midi, baseMidi);

  if (technique === 'bend') {
    const targetRate = calcPlaybackRate(midi + 2, baseMidi);
    const bendDur    = Math.min(0.16, noteDurationSec * 0.45);
    source.playbackRate.setValueAtTime(source.playbackRate.value, t0);
    source.playbackRate.linearRampToValueAtTime(targetRate, t0 + bendDur);
  }

  if (technique === 'vibrato') {
    const lfo = ac.createOscillator();
    lfo.frequency.value = 5.5;
    const depth = ac.createGain();
    depth.gain.value = source.playbackRate.value * 0.008;
    lfo.connect(depth);
    depth.connect(source.playbackRate);
    lfo.start(t0 + 0.06);
    lfo.stop(stopTime);
  }

  source.connect(gainNode);
  source.start(t0);
  source.stop(stopTime);

  // Register for stop tracking
  const note: ActiveNote = { source, gain: gainNode };
  activeNotes.add(note);
  source.onended = () => activeNotes.delete(note);
}

// ─── Sequence Scheduler ───────────────────────────────────────────────────────

export interface ScheduledSequence {
  cancel: () => void;
}

type OnVisualBeat = (beatIdx: number, frets: [number, number][]) => void;

const OPEN_MIDI = [40, 45, 50, 55, 59, 64];

function isPlayed(val: number | 'x' | null): val is number {
  return typeof val === 'number' && val >= 0;
}

export function scheduleTab(
  beats: { strings: (number | 'x' | null)[]; technique?: TabBeat['technique'] }[],
  bpm: number,
  onVisualBeat: OnVisualBeat,
  onDone: () => void,
): ScheduledSequence {
  const ac         = getCtx();
  const msPerBeat  = (60 / bpm) * 1000;
  const secPerBeat = msPerBeat / 1000;

  let cancelled = false;
  const timers: number[] = [];

  beats.forEach((beat, bi) => {
    const beatStartSec = ac.currentTime + bi * secPerBeat;
    const technique    = beat.technique ?? 'normal';

    beat.strings.forEach((val, stringIdx) => {
      if (isPlayed(val)) {
        const midi = OPEN_MIDI[stringIdx] + val;
        playGuitarNote(midi, technique, secPerBeat, beatStartSec);
      }
    });

    const tid = window.setTimeout(() => {
      if (cancelled) return;
      const activeFrets: [number, number][] = [];
      beat.strings.forEach((val, si) => {
        if (isPlayed(val)) activeFrets.push([si, val as number]);
      });
      onVisualBeat(bi, activeFrets);
    }, bi * msPerBeat);
    timers.push(tid);
  });

  const doneTid = window.setTimeout(() => {
    if (!cancelled) onDone();
  }, beats.length * msPerBeat);
  timers.push(doneTid);

  return {
    cancel: () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      stopAllNotes();
    },
  };
}

export function resumeAudio(): void {
  getCtx();
}
