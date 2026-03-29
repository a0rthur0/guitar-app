// ─── Note & Music Theory Primitives ──────────────────────────────────────────

export type NoteName = 'A' | 'A#' | 'Bb' | 'B' | 'C' | 'C#' | 'Db' | 'D' | 'D#' | 'Eb' | 'E' | 'F' | 'F#' | 'Gb' | 'G' | 'G#' | 'Ab';
export type StringName = 'e' | 'B' | 'G' | 'D' | 'A' | 'E';
export type ScaleType = 'major' | 'naturalMinor' | 'minorPentatonic' | 'majorPentatonic' | 'blues' | 'dorian' | 'phrygian' | 'lydian' | 'harmonicMinor' | 'mixolydian';
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Stage = 'foundations' | 'rhythm' | 'major-scale' | 'pentatonic' | 'licks' | 'improvisation' | 'modes' | 'emo-math';

// A single fret position on the neck: [stringIndex 0=low-E, fretNumber]
export type FretPosition = [number, number];

// ─── Tab Data Model ───────────────────────────────────────────────────────────

// A single beat/moment in a tab: each string can have a fret number, 'x' (mute), or null (not played)
export interface TabBeat {
  // Index 0 = low E string, index 5 = high e string
  strings: (number | 'x' | null)[];
  durationMs?: number; // for animation; defaults to beat duration at current BPM
  technique?: 'normal' | 'bend' | 'slide-up' | 'slide-down' | 'hammer-on' | 'pull-off' | 'vibrato';
}

export interface TabData {
  bpm: number;
  beats: TabBeat[];
  // Raw ASCII tab for display fallback
  ascii?: string[];
}

// ─── Chord Data Model ─────────────────────────────────────────────────────────

export interface ChordData {
  name: string;
  // Fret number per string [lowE, A, D, G, B, highE]. -1 = mute, 0 = open
  frets: [number, number, number, number, number, number];
  // Finger number per string [lowE..highE]. 0 = no finger / open
  fingers: [number, number, number, number, number, number];
  // Fret offset if chord starts above fret 1 (e.g. barre at fret 5)
  baseFret?: number;
  barreStartString?: number; // string index where barre begins
  barreEndString?: number;   // string index where barre ends
}

// ─── Scale Visualization Data ─────────────────────────────────────────────────

export interface ScalePosition {
  label: string;           // e.g. "Position 1 (Root on E string)"
  cagedShape?: string;     // 'C' | 'A' | 'G' | 'E' | 'D'
  // Notes to highlight: [stringIndex, fretNumber, isRoot]
  notes: [number, number, boolean][];
  startFret: number;
  endFret: number;
}

export interface ScaleData {
  root: NoteName;
  type: ScaleType;
  notes: NoteName[];       // notes in the scale, in order
  positions: ScalePosition[];
}

// ─── Lesson ───────────────────────────────────────────────────────────────────

export type LessonContentBlock =
  | { type: 'text'; body: string }
  | { type: 'tip'; body: string }
  | { type: 'callout'; label: string; body: string }  // e.g. "TEACHER'S NOTE", "WHY THIS MATTERS"
  | { type: 'tab'; data: TabData; label?: string }
  | { type: 'chord'; data: ChordData }
  | { type: 'chordGroup'; chords: ChordData[]; label?: string }
  | { type: 'scale'; data: ScaleData; label?: string }
  | { type: 'lick'; tab: TabData; scale?: ScaleData; label: string; style?: string }
  | {
      type: 'gtpTab';
      /** Path relative to /public — e.g. "tabs/Delta Sleep/Delta Sleep-Hotel 24-10-30-2023.gp" */
      file: string;
      /** Which track to show (0-indexed). Default 0 = first guitar track. */
      trackIndex?: number;
      /** First measure to display (1-indexed) */
      measureStart: number;
      /** Last measure to display (1-indexed) */
      measureEnd: number;
      /** Displayed above the tab — song title + what the passage demonstrates */
      label: string;
    };

export interface Lesson {
  id: string;
  title: string;
  subtitle?: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  content: LessonContentBlock[];
  practiceGoal: string;    // Single clear sentence: what can you do after this lesson?
}

// ─── Module ───────────────────────────────────────────────────────────────────

export interface Module {
  id: string;
  title: string;
  subtitle: string;
  stage: Stage;
  difficulty: Difficulty;
  estimatedMinutes: number;
  icon: string;            // emoji or icon key
  description: string;    // 1–2 sentences, teacher-voice, explains "why"
  lessons: Lesson[];
  // Optional: scale/chord data used across the whole module
  scaleData?: ScaleData;
}

// ─── Stage / Curriculum ───────────────────────────────────────────────────────

export interface StageDefinition {
  id: Stage;
  title: string;
  tagline: string;
  color: string;           // CSS accent color for this stage
  modules: Module[];
  // prerequisite stages that must have progress before this unlocks
  prerequisites?: Stage[];
}

// ─── Progress ────────────────────────────────────────────────────────────────

export interface ProgressState {
  completedLessons: string[];   // lesson IDs
  completedModules: string[];   // module IDs
  currentModuleId: string | null;
  currentLessonId: string | null;
  lastVisited: number;          // timestamp
}
