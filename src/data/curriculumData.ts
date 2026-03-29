import { Module, StageDefinition, ScaleData, ChordData, TabData } from '../types';

// ─── GTP file path helpers ────────────────────────────────────────────────────
// All paths are relative to /public — TabViewer prepends /
const GTP = {
  // Delta Sleep
  CAMP_ADVENTURE:     'tabs/Delta Sleep/Delta Sleep-Camp Adventure Guitar Tabs-12-23-2024.gp',
  EL_PASTOR:          'tabs/Delta Sleep/Delta Sleep-El Pastor-07-05-2018.gp',
  HOTEL_24:           'tabs/Delta Sleep/Delta Sleep-Hotel 24-10-30-2023.gp',
  LAKE_SPRINKLE:      'tabs/Delta Sleep/Delta Sleep-Lake Sprinkle Sprankle-02-15-2026.gp',
  SPY_DOLPHIN:        'tabs/Delta Sleep/Delta Sleep-Spy Dolphin-11-14-2025.gp',
  THE_DETAIL:         'tabs/Delta Sleep/Delta Sleep-The Detail-10-30-2023 (1).gp',
  SOFTEST_TOUCH:      'tabs/Delta Sleep/Delta Sleep-The Softest Touch-10-30-2023.gp',
  THREE_GHOSTS:       'tabs/Delta Sleep/Delta Sleep-Three Ghosts-10-30-2023.gp',
  VIEW_TO_A_FILL:     'tabs/Delta Sleep/Delta Sleep-View To A Fill-06-24-2023.gp',
  // Saosin
  SAOSIN_01:          "tabs/Saosin_Self-Titled/2. GuitarPro Files/01 But, It's Far Better to Learn GP.gp",
  SAOSIN_02:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/02 Sleepers GP.gp',
  SAOSIN_03:          "tabs/Saosin_Self-Titled/2. GuitarPro Files/03 It's So Simple! GP.gp",
  SAOSIN_04:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/04 Voices GP.gp',
  SAOSIN_05:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/05 Finding Home GP.gp',
  SAOSIN_06:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/06 Follow and Feel GP.gp',
  SAOSIN_07:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/07 Come Close GP.gp',
  SAOSIN_08:          "tabs/Saosin_Self-Titled/2. GuitarPro Files/08 I Never Wanted To GP.gp",
  SAOSIN_09:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/09 Collapse GP.gp',
  SAOSIN_10:          "tabs/Saosin_Self-Titled/2. GuitarPro Files/10 You're Not Alone GP.gp",
  SAOSIN_11:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/11 Bury Your Head GP.gp',
  SAOSIN_12:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/12 Some Sense of Security GP.gp',
  SAOSIN_13:          'tabs/Saosin_Self-Titled/2. GuitarPro Files/13 Let Go Control GP.gp',
} as const;

// ─── Tab Data Helpers ─────────────────────────────────────────────────────────
function makeTab(strings: (number | 'x' | null)[][], bpm = 80, technique: TabData['beats'][0]['technique'] = 'normal'): TabData {
  return {
    bpm,
    beats: strings.map(s => ({
      strings: s.map(v => (v === -1 ? 'x' : v)) as (number | 'x' | null)[],
      technique,
    })),
  };
}

// ─── Scale Data ───────────────────────────────────────────────────────────────
// Taught as 3 CAGED positions (E, A, D shapes) — not 5 boxes
const aMajorScale: ScaleData = {
  root: 'A',
  type: 'major',
  notes: ['A', 'B', 'C#', 'D', 'E', 'F#', 'G#'],
  positions: [
    {
      label: 'E-shape — root on low E (fret 5)',
      cagedShape: 'E',
      startFret: 4,
      endFret: 9,
      notes: [
        [0, 5, true],  [0, 7, false],
        [1, 4, false], [1, 5, false], [1, 7, false],
        [2, 4, false], [2, 6, false], [2, 7, false],
        [3, 4, false], [3, 6, false],
        [4, 5, false], [4, 7, false],
        [5, 5, true],  [5, 7, false],
      ],
    },
    {
      label: 'A-shape — root on A string (fret 12 / open)',
      cagedShape: 'A',
      startFret: 9,
      endFret: 14,
      notes: [
        [0, 9, false],  [0, 11, false],
        [1, 9, false],  [1, 11, false],
        [2, 9, false],  [2, 11, false],
        [3, 9, false],  [3, 11, false],
        [4, 12, true],  [4, 14, false],
        [5, 9, false],  [5, 11, false],
      ],
    },
    {
      label: 'D-shape — root on B string (fret 10)',
      cagedShape: 'D',
      startFret: 7,
      endFret: 12,
      notes: [
        [0, 7, false], [0, 9, false],
        [1, 7, false], [1, 9, false],
        [2, 6, false], [2, 7, false], [2, 9, false],
        [3, 7, false], [3, 9, false],
        [4, 7, false], [4, 9, true],
        [5, 7, false], [5, 9, false],
      ],
    },
  ],
};

const aMinorPentatonic: ScaleData = {
  root: 'A',
  type: 'minorPentatonic',
  notes: ['A', 'C', 'D', 'E', 'G'],
  positions: [
    {
      label: 'E-shape position — frets 5–8',
      cagedShape: 'E',
      startFret: 4,
      endFret: 9,
      notes: [
        [0, 5, true],  [0, 8, false],
        [1, 5, false], [1, 7, false],
        [2, 5, false], [2, 7, false],
        [3, 5, false], [3, 7, false],
        [4, 5, false], [4, 8, false],
        [5, 5, true],  [5, 8, false],
      ],
    },
    {
      label: 'A-shape position — frets 7–10',
      cagedShape: 'A',
      startFret: 6,
      endFret: 11,
      notes: [
        [0, 7, false],  [0, 10, false],
        [1, 7, false],  [1, 10, false],
        [2, 7, false],  [2, 9, false],
        [3, 7, false],  [3, 10, false],
        [4, 7, true],   [4, 10, false],
        [5, 7, false],  [5, 10, false],
      ],
    },
    {
      label: 'D-shape position — frets 10–13',
      cagedShape: 'D',
      startFret: 9,
      endFret: 14,
      notes: [
        [0, 10, false], [0, 12, false],
        [1, 10, false], [1, 13, false],
        [2, 9, false],  [2, 12, false],
        [3, 10, true],  [3, 12, false],
        [4, 10, false], [4, 12, false],
        [5, 10, false], [5, 12, false],
      ],
    },
    {
      label: 'Box 4 (frets 12–15)',
      cagedShape: 'A',
      startFret: 11,
      endFret: 16,
      notes: [
        [0, 12, false], [0, 15, false],
        [1, 12, false], [1, 15, false],
        [2, 12, false], [2, 14, false],
        [3, 12, true],  [3, 14, false],
        [4, 12, false], [4, 14, false],
        [5, 12, false], [5, 15, false],
      ],
    },
    {
      label: 'Box 5 (frets 2–5)',
      cagedShape: 'G',
      startFret: 1,
      endFret: 6,
      notes: [
        [0, 2, false], [0, 5, true],
        [1, 2, false], [1, 5, false],
        [2, 2, false], [2, 4, false],
        [3, 2, false], [3, 5, false],
        [4, 3, false], [4, 5, false],
        [5, 2, false], [5, 5, true],
      ],
    },
  ],
};

const aBluesScale: ScaleData = {
  root: 'A',
  type: 'blues',
  notes: ['A', 'C', 'D', 'D#', 'E', 'G'],
  positions: [
    {
      label: 'E-shape blues position — with the blue note (Eb)',
      cagedShape: 'E',
      startFret: 4,
      endFret: 9,
      notes: [
        [0, 5, true],  [0, 8, false],
        [1, 5, false], [1, 6, false], [1, 7, false],
        [2, 5, false], [2, 7, false],
        [3, 5, false], [3, 6, false], [3, 7, false],
        [4, 5, false], [4, 8, false],
        [5, 5, true],  [5, 8, false],
      ],
    },
  ],
};

// ─── Chord Data ───────────────────────────────────────────────────────────────
const chords: Record<string, ChordData> = {
  Em: { name: 'Em', frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
  E:  { name: 'E',  frets: [0, 2, 2, 1, 0, 0], fingers: [0, 3, 4, 1, 0, 0] },
  Am: { name: 'Am', frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 3, 4, 2, 0] },
  A:  { name: 'A',  frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 2, 3, 4, 0] },
  D:  { name: 'D',  frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
  G:  { name: 'G',  frets: [3, 2, 0, 0, 0, 3], fingers: [3, 2, 0, 0, 0, 4] },
  C:  { name: 'C',  frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  Dm: { name: 'Dm', frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
  Fmaj: {
    name: 'F (E-shape barre)',
    frets: [1, 1, 2, 3, 3, 1], fingers: [1, 1, 2, 4, 3, 1],
    barreStartString: 0, barreEndString: 5, baseFret: 1,
  },
  Bm: {
    name: 'Bm (A-shape barre)',
    frets: [2, 2, 4, 4, 3, 2], fingers: [1, 1, 3, 4, 2, 1],
    barreStartString: 0, barreEndString: 5, baseFret: 2,
  },
  // Open/extended voicings from Trevor Wong — the actual harmonic language of math/emo
  Asus2:   { name: 'Asus2',    frets: [-1, 0, 2, 2, 0, 0], fingers: [0, 0, 2, 3, 0, 0] },
  Dsus2:   { name: 'Dsus2',    frets: [-1, -1, 0, 2, 3, 0], fingers: [0, 0, 0, 1, 3, 0] },
  Esus2:   { name: 'Esus2',    frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0] },
  Cadd9:   { name: 'Cadd9',    frets: [-1, 3, 2, 0, 3, 0], fingers: [0, 3, 2, 0, 4, 0] },
  Em7open: { name: 'Em7',      frets: [0, 2, 2, 0, 3, 0], fingers: [0, 2, 3, 0, 4, 0] },
  G5add9:  { name: 'Gadd9',    frets: [3, 2, 0, 0, 3, 3], fingers: [3, 2, 0, 0, 4, 4] },
  Fmaj7:   { name: 'Fmaj7',    frets: [-1, -1, 3, 2, 1, 0], fingers: [0, 0, 4, 3, 1, 0] },
  Em11:    { name: 'Em11',     frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0] },
  Cmaj7:   { name: 'Cmaj7',    frets: [-1, 3, 2, 0, 0, 0], fingers: [0, 3, 2, 0, 0, 0] },
  // "Sparkle" chord — Cmaj7#11
  sparkle: { name: 'Cmaj7#11', frets: [-1, 3, 4, 4, 5, 0], fingers: [0, 1, 2, 3, 4, 0] },
  AFchord: { name: 'Am(add9)', frets: [-1, 0, 2, 2, 1, 2], fingers: [0, 0, 2, 3, 1, 4] },
  DaddB:   { name: 'D/F#',    frets: [2, -1, 0, 2, 3, 2], fingers: [1, 0, 0, 2, 4, 3] },
};

// ─── Modes ────────────────────────────────────────────────────────────────────
const dorianScale: ScaleData = {
  root: 'A',
  type: 'dorian',
  notes: ['A', 'B', 'C', 'D', 'E', 'F#', 'G'],
  positions: [
    {
      label: 'Dorian — E-shape position (fret 5)',
      cagedShape: 'E',
      startFret: 4,
      endFret: 9,
      notes: [
        [0, 5, true],  [0, 7, false],
        [1, 5, false], [1, 7, false],
        [2, 4, false], [2, 5, false], [2, 7, false],
        [3, 5, false], [3, 7, false],
        [4, 5, false], [4, 7, false],
        [5, 5, true],  [5, 7, false],
      ],
    },
    {
      label: 'Dorian — D-shape position',
      cagedShape: 'D',
      startFret: 7,
      endFret: 12,
      notes: [
        [0, 7, false], [0, 9, false],
        [1, 7, false], [1, 9, false], [1, 10, false],
        [2, 7, false], [2, 9, false],
        [3, 7, false], [3, 9, false],
        [4, 7, true],  [4, 9, false],
        [5, 7, false], [5, 9, false],
      ],
    },
  ],
};

const phrygianScale: ScaleData = {
  root: 'E',
  type: 'phrygian',
  notes: ['E', 'F', 'G', 'A', 'B', 'C', 'D'],
  positions: [
    {
      label: 'E Phrygian — open position',
      cagedShape: 'E',
      startFret: 0,
      endFret: 5,
      notes: [
        [0, 0, true],  [0, 1, false], [0, 3, false],
        [1, 0, false], [1, 2, false], [1, 3, false],
        [2, 0, false], [2, 2, false],
        [3, 0, false], [3, 2, false],
        [4, 0, false], [4, 2, false], [4, 3, false],
        [5, 0, true],  [5, 1, false], [5, 3, false],
      ],
    },
    {
      label: 'E Phrygian — fret 7 position',
      cagedShape: 'A',
      startFret: 6,
      endFret: 11,
      notes: [
        [0, 7, true],  [0, 8, false], [0, 10, false],
        [1, 7, false], [1, 8, false], [1, 10, false],
        [2, 7, false], [2, 9, false],
        [3, 7, false], [3, 9, false],
        [4, 7, false], [4, 9, false], [4, 10, false],
        [5, 7, true],  [5, 8, false], [5, 10, false],
      ],
    },
  ],
};

const lydianScale: ScaleData = {
  root: 'G',
  type: 'lydian',
  notes: ['G', 'A', 'B', 'C#', 'D', 'E', 'F#'],
  positions: [
    {
      label: 'G Lydian — open position',
      cagedShape: 'G',
      startFret: 2,
      endFret: 7,
      notes: [
        [0, 3, true],  [0, 5, false],
        [1, 3, false], [1, 5, false],
        [2, 2, false], [2, 4, false], [2, 5, false],
        [3, 2, false], [3, 4, false],
        [4, 2, false], [4, 3, false], [4, 5, false],
        [5, 3, true],  [5, 5, false],
      ],
    },
  ],
};

const harmonicMinorScale: ScaleData = {
  root: 'A',
  type: 'harmonicMinor',
  notes: ['A', 'B', 'C', 'D', 'E', 'F', 'G#'],
  positions: [
    {
      label: 'A Harmonic Minor — E-shape position',
      cagedShape: 'E',
      startFret: 4,
      endFret: 10,
      notes: [
        [0, 5, true],  [0, 7, false], [0, 8, false],
        [1, 5, false], [1, 6, false], [1, 8, false],
        [2, 5, false], [2, 7, false],
        [3, 5, false], [3, 7, false],
        [4, 4, false], [4, 5, false], [4, 7, false],
        [5, 5, true],  [5, 7, false], [5, 8, false],
      ],
    },
  ],
};

// ─── STAGE 1: FOUNDATIONS ─────────────────────────────────────────────────────
const foundationsModules: Module[] = [
  {
    id: 'guitar-anatomy',
    title: 'Guitar Anatomy & Setup',
    subtitle: 'Know your instrument before you play it',
    stage: 'foundations',
    difficulty: 'beginner',
    estimatedMinutes: 10,
    icon: '🎸',
    description: 'Before you can hear what you\'re doing wrong — or right — you need to know what you\'re holding. This module gets the vocabulary locked in. That vocabulary pays off immediately when you start learning from tabs.',
    lessons: [
      {
        id: 'guitar-anatomy-1',
        title: 'Parts of the Guitar',
        difficulty: 'beginner',
        estimatedMinutes: 5,
        practiceGoal: 'Name every part of the guitar from headstock to strap pin without looking.',
        content: [
          {
            type: 'text',
            body: 'The guitar has three main sections: the **headstock** (tuning pegs), the **neck** (where your fretting hand works), and the **body** (where sound resonates or pickups capture it). On an electric, pickups convert string vibration to signal — the quality of that signal is why a clean tone through a good amp sounds like Delta Sleep, and not like a demo.',
          },
          {
            type: 'callout',
            label: 'WHY THIS MATTERS',
            body: 'Being able to describe a problem precisely — "there\'s buzz at fret 3 on the G string," "the nut slot is too low" — means you can fix it, ask about it, or describe it to a tech. Vocabulary is leverage.',
          },
          {
            type: 'text',
            body: '**String names from low to high:** E · A · D · G · B · e\n\nThe low E is the thickest, closest to the ceiling when you hold the guitar normally. The high e is the thinnest, closest to the floor. When someone says "fret 5 on the A string," you need to know exactly where that is without thinking.',
          },
          {
            type: 'tip',
            body: 'Delta Sleep play through clean amps with light-gauge strings (.009–.042 range) — that crystalline clarity you hear on Hotel 24 requires strings that can ring freely. String choice is a tone decision, not just a comfort decision.',
          },
        ],
      },
      {
        id: 'guitar-anatomy-2',
        title: 'Reading Guitar Tabs',
        difficulty: 'beginner',
        estimatedMinutes: 5,
        practiceGoal: 'Read and play the opening 4 notes of a real tab without any guidance.',
        content: [
          {
            type: 'text',
            body: 'Tab is a visual language. Six horizontal lines = six strings. **Bottom line = low E string** (the thickest). Numbers = fret positions. Zero = open string. Read left to right like a sentence.\n\nNumbers stacked vertically = play simultaneously (a chord). Numbers in sequence = play one at a time.',
          },
          {
            type: 'callout',
            label: 'HOW TO READ THIS',
            body: 'The line at the bottom of any tab is always your low E string. This is the opposite of how you look down at the guitar — it\'s the convention. It feels backward for about two weeks, then it becomes automatic.',
          },
          {
            type: 'gtpTab',
            file: GTP.CAMP_ADVENTURE,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 4,
            label: 'Delta Sleep — Camp Adventure (mm. 1–4): Your first real tab',
          },
          {
            type: 'tip',
            body: 'Camp Adventure is at 68 BPM — slow for Delta Sleep. Start even slower. Every musician who\'s fast got fast by practising slowly. There are no shortcuts.',
          },
        ],
      },
    ],
  },
  {
    id: 'tuning-and-technique',
    title: 'Tuning & Left-Hand Technique',
    subtitle: 'The foundation of every sound you\'ll ever make',
    stage: 'foundations',
    difficulty: 'beginner',
    estimatedMinutes: 15,
    icon: '🎵',
    description: 'An out-of-tune guitar teaches your ear the wrong thing every time you play. Bad fretting technique causes pain and limits speed. These two things must be right before anything else matters.',
    lessons: [
      {
        id: 'tuning-1',
        title: 'Standard Tuning & How to Tune',
        difficulty: 'beginner',
        estimatedMinutes: 5,
        practiceGoal: 'Tune your guitar to standard tuning with a clip-on tuner before every single practice session.',
        content: [
          {
            type: 'text',
            body: 'Standard tuning from low to high: **E2 · A2 · D3 · G3 · B3 · E4**. Use a clip-on chromatic tuner (recommended), a phone app, or your DAW\'s built-in tuner. Always tune up to pitch — approach notes from below to reduce string slippage at the tuning peg.',
          },
          {
            type: 'callout',
            label: 'NON-NEGOTIABLE',
            body: 'Playing an out-of-tune guitar trains your ear to accept wrong pitches. Ear training happens every session whether you intend it or not. The Delta Sleep recordings are meticulously in tune — you cannot develop an ear for their music while playing out of tune.',
          },
          {
            type: 'tip',
            body: 'Relative tuning backup: fret low E at fret 5 = A. Tune A string to match. A string fret 5 = D. D string fret 5 = G. G string fret 4 = B. B string fret 5 = high e. Use a tuner for accuracy, this method for emergencies.',
          },
        ],
      },
      {
        id: 'technique-1',
        title: 'Left-Hand Fretting Technique',
        difficulty: 'beginner',
        estimatedMinutes: 10,
        practiceGoal: 'Fret a single note cleanly with each finger — no buzz, no adjacent string muting.',
        content: [
          {
            type: 'text',
            body: 'Press the string down **just behind the fret wire** — between the fret and the nut, as close to the fret as possible without being on top of it. Use your fingertip, not the pad. Keep your thumb behind the neck, roughly opposite your middle finger.',
          },
          {
            type: 'callout',
            label: 'THE #1 BEGINNER MISTAKE',
            body: 'Pressing in the middle of the fret space causes buzz and requires more force. The closer to the fret wire, the less pressure needed and the cleaner the note. This is physics — not technique.',
          },
          {
            type: 'tab',
            label: 'One-Finger-Per-Fret Chromatic Warm-Up',
            data: makeTab([
              [null, null, null, null, null, 1],
              [null, null, null, null, null, 2],
              [null, null, null, null, null, 3],
              [null, null, null, null, null, 4],
              [null, null, null, null, null, 3],
              [null, null, null, null, null, 2],
              [null, null, null, null, null, 1],
            ], 60),
          },
          {
            type: 'tip',
            body: 'Fingers 1–4 on frets 1–4. Don\'t let unused fingers fly away from the neck — keep them hovering close. That hovering discipline is what separates fast players from slow ones. It\'s not strength. It\'s proximity.',
          },
        ],
      },
    ],
  },
  {
    id: 'first-open-chords',
    title: 'First Open Chords',
    subtitle: 'Not the chords you\'ll use forever — but the ones that teach your hand how to move',
    stage: 'foundations',
    difficulty: 'beginner',
    estimatedMinutes: 25,
    icon: '🎶',
    description: 'Open chords are the gateway to everything — barre chords, extended voicings, CAGED shapes. Learn these five and you\'ll understand the physical logic that makes the more interesting chords possible.',
    lessons: [
      {
        id: 'open-chords-1',
        title: 'Em and Am — Your First Two Chords',
        difficulty: 'beginner',
        estimatedMinutes: 8,
        practiceGoal: 'Switch between Em and Am cleanly at 60 BPM, 16 times in a row without stopping.',
        content: [
          {
            type: 'text',
            body: 'Em and Am are the best starting chords: two fingers each, instantly musical, present in virtually every genre. Em is dark and open. Am has that melancholic pull that shows up throughout Saosin\'s slower sections.',
          },
          {
            type: 'chordGroup',
            label: 'Your First Two Chords',
            chords: [chords.Em, chords.Am],
          },
          {
            type: 'callout',
            label: 'TEACHER\'S NOTE',
            body: 'The low E string on Am (marked X) should not sound. Mute it with your thumb wrapping slightly over the neck, or simply avoid it with your pick. Getting this right now means you won\'t have to unlearn a bad habit later.',
          },
          {
            type: 'tab',
            label: 'Em → Am Switching Exercise',
            data: makeTab([
              [0, 2, 2, 0, 0, 0],
              [0, 2, 2, 0, 0, 0],
              [-1, 0, 2, 2, 1, 0],
              [-1, 0, 2, 2, 1, 0],
            ], 60),
          },
          {
            type: 'tip',
            body: 'Slow is smooth, smooth is fast. If 60 BPM isn\'t clean, play it at 40. Speed is a byproduct of accuracy repeated, not something you practise directly.',
          },
        ],
      },
      {
        id: 'open-chords-2',
        title: 'E, A, and D — Major Chords',
        difficulty: 'beginner',
        estimatedMinutes: 10,
        practiceGoal: 'Switch between E, A, and D without pausing between changes.',
        content: [
          {
            type: 'text',
            body: 'These three major chords are the building blocks of the CAGED system — which you\'ll learn properly in Stage 2. For now: E, A, and D are the three moveable shapes that cover the entire neck. Every other chord you\'ll ever play is one of these shapes moved up the neck.',
          },
          {
            type: 'chordGroup',
            label: 'The Three Foundation Shapes',
            chords: [chords.E, chords.A, chords.D],
          },
          {
            type: 'callout',
            label: 'WHY THESE THREE MATTER',
            body: 'E, A, and D aren\'t just three chords. They\'re three shapes that repeat all the way up the neck. When you hear Saosin moving between chord positions mid-song without changing key, this is the system behind it. Open chords are just these shapes at fret zero.',
          },
          {
            type: 'tip',
            body: 'Pivot between E and A by keeping your index and middle fingers close together — they shift as a unit. For D, tuck your ring finger under and curl your pinky. It\'s tight. Your hand will adapt within a week of daily practice.',
          },
        ],
      },
      {
        id: 'open-chords-3',
        title: 'G and C — Completing the Set',
        difficulty: 'beginner',
        estimatedMinutes: 7,
        practiceGoal: 'Play G–C–D–G in a loop at 70 BPM without stopping.',
        content: [
          {
            type: 'text',
            body: 'G and C round out the five open chord shapes. They feel harder than E, A, D because they stretch more fingers. G in particular — ring, pinky, and middle all in awkward positions. This awkwardness is temporary.',
          },
          {
            type: 'chordGroup',
            label: 'G and C',
            chords: [chords.G, chords.C],
          },
          {
            type: 'callout',
            label: 'TEACHER\'S NOTE',
            body: 'C is the hardest open chord for most beginners. Ring finger on string 5 fret 3 tends to accidentally mute the open B string. Practise pressing each note individually, listen for any string that isn\'t ringing, and fix it before you strum. Sound before speed.',
          },
          {
            type: 'tab',
            label: 'G → C → D → G progression — strum each chord once',
            data: makeTab([
              [3, 2, 0, 0, 0, 3],  // G
              [3, 2, 0, 0, 0, 3],
              [-1, 3, 2, 0, 1, 0], // C
              [-1, 3, 2, 0, 1, 0],
              [-1, -1, 0, 2, 3, 2], // D
              [-1, -1, 0, 2, 3, 2],
              [3, 2, 0, 0, 0, 3],  // G
              [3, 2, 0, 0, 0, 3],
            ], 70),
          },
          {
            type: 'tip',
            body: 'G to C transition: if you play G with fingers 2, 3, 4 (leaving your index free), you can keep fingers 3 and 4 anchored on strings 1 and 2 while your index and middle move to form C. This "anchor finger" approach cuts transition time significantly.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE 2: RHYTHM & CHORDS ─────────────────────────────────────────────────
const rhythmModules: Module[] = [
  {
    id: 'strumming-patterns',
    title: 'Strumming & Rhythm',
    subtitle: 'Rhythm is what makes music feel alive instead of just correct',
    stage: 'rhythm',
    difficulty: 'beginner',
    estimatedMinutes: 25,
    icon: '🥁',
    description: 'Playing the right chords means nothing if your timing drifts. Rhythm is the foundation. This module covers straight strumming, then the syncopated patterns that define math rock and post-hardcore.',
    lessons: [
      {
        id: 'strumming-1',
        title: 'The Down-Strum Foundation',
        difficulty: 'beginner',
        estimatedMinutes: 8,
        practiceGoal: 'Strum a steady down-strum on Em for 2 minutes at 70 BPM without stopping.',
        content: [
          {
            type: 'text',
            body: 'Before any pattern, master this: a completely even, relaxed down-strum. Your **wrist** does the work, not your elbow. The pick brushes through the strings with just enough contact. Too stiff = clunky. Too loose = missing strings.',
          },
          {
            type: 'callout',
            label: 'THE METRONOME IS NOT OPTIONAL',
            body: 'The metronome reveals every inconsistency. That discomfort is the point — it\'s showing you exactly where your timing drifts. Set it to 60 BPM, count "1 2 3 4" out loud, strum once per beat. Do this every session.',
          },
          {
            type: 'tab',
            label: 'Steady down-strum — Em, one strum per beat at 70 BPM',
            data: makeTab([
              [0, 2, 2, 0, 0, 0], // Em
              [0, 2, 2, 0, 0, 0],
              [0, 2, 2, 0, 0, 0],
              [0, 2, 2, 0, 0, 0],
              [0, 2, 2, 0, 0, 0],
              [0, 2, 2, 0, 0, 0],
              [0, 2, 2, 0, 0, 0],
              [0, 2, 2, 0, 0, 0],
            ], 70),
          },
          {
            type: 'tip',
            body: 'Hold the pick at a slight angle to the strings — not flat. Let it flex slightly on each strum. This gives you a warmer tone and eliminates that harsh scraping sound that plagues beginners.',
          },
        ],
      },
      {
        id: 'strumming-2',
        title: 'Syncopated Patterns — The Math Rock Way',
        difficulty: 'beginner',
        estimatedMinutes: 17,
        practiceGoal: 'Play a syncopated strum pattern over Em for 1 minute cleanly at 80 BPM.',
        content: [
          {
            type: 'text',
            body: 'Most rock is built on a "constant motion" principle: your strumming arm never stops moving. Strums happen when the pick makes contact. Missing a strum = arm still moves, pick just lifts slightly.\n\nMath rock strumming is usually **short, stabby strums** with rests between — the space is part of the rhythm, not silence to fill.',
          },
          {
            type: 'callout',
            label: 'THE MATH ROCK STRUM',
            body: 'Instead of strumming through all the beats, math rock often accents beats 1 and 3, lets strings ring briefly, then cuts them with palm-muting or hand damping. The resulting staccato/legato contrast is a defining texture of the genre — hear it clearly in Delta Sleep\'s strummed sections.',
          },
          {
            type: 'gtpTab',
            file: GTP.THREE_GHOSTS,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 8,
            label: 'Delta Sleep — Three Ghosts (mm. 1–8): Rhythmic strum approach in context',
          },
          {
            type: 'tip',
            body: '"Chunk" muting: relax your fretting hand fingers to lightly touch (but not press) all strings, then strum. This gives you the percussive dead-note texture behind the chord changes. It\'s how math rock rhythms stay crisp without getting muddy.',
          },
        ],
      },
    ],
  },
  {
    id: 'caged-system',
    title: 'The CAGED System',
    subtitle: 'The framework that makes the whole neck make sense',
    stage: 'rhythm',
    difficulty: 'intermediate',
    estimatedMinutes: 40,
    icon: '🗺',
    description: 'CAGED is how professional guitarists organize the fretboard. Five chord shapes — really three practical ones — tile the entire neck. Once you see this, you see why Saosin can play the same chord in four different positions without changing key.',
    lessons: [
      {
        id: 'caged-1',
        title: 'What CAGED Actually Is',
        difficulty: 'intermediate',
        estimatedMinutes: 10,
        practiceGoal: 'Explain the CAGED system in your own words and identify an E-shape and A-shape for C major on the neck.',
        content: [
          {
            type: 'text',
            body: 'CAGED stands for five open chord shapes: **C, A, G, E, D**. Here\'s the insight that changes everything:\n\nEvery open chord shape is also a **moveable shape**. The E shape (your open E chord) can slide up the neck with a barre replacing the nut. Barre at fret 1 = F major. Fret 3 = G major. Fret 5 = A major. The shape is the same — only the position changes.',
          },
          {
            type: 'callout',
            label: 'THE SIMPLIFICATION (from Dustin Hofsess — CAGED Unlocked)',
            body: 'You don\'t need to memorize all five shapes equally. In practice, guitarists use three:\n\n• **E shape** — root on low E string\n• **A shape** — root on A string\n• **D shape** — root on B string\n\nThese three shapes (call them EAD) cover every chord on the neck. Adjacent shapes share notes — that\'s how you connect them seamlessly.',
          },
          {
            type: 'chordGroup',
            label: 'The Three Practical CAGED Shapes (shown as open chords)',
            chords: [chords.E, chords.A, chords.D],
          },
          {
            type: 'tip',
            body: 'The G and C shapes are real — but they\'re harder to voice and overlap significantly with E and A. Hofsess\'s CAGED Unlocked proves you can navigate the entire neck with just EAD. Start there.',
          },
        ],
      },
      {
        id: 'caged-2',
        title: 'Moving Shapes Up the Neck — Barre Chords',
        difficulty: 'intermediate',
        estimatedMinutes: 15,
        practiceGoal: 'Play F major as an E-shape barre chord with all strings ringing cleanly.',
        content: [
          {
            type: 'text',
            body: 'The E-shape barre chord: place your index finger flat across all 6 strings at fret 1 (this is the barre — it replaces the nut). Then form the E chord shape with your remaining fingers. Middle finger on G string fret 2, ring and pinky on A and D strings fret 3. That\'s F major.',
          },
          {
            type: 'chord',
            data: chords.Fmaj,
          },
          {
            type: 'callout',
            label: 'WHY F MAJOR IS HARD',
            body: 'Fret 1 is the hardest position on the neck — strings have maximum tension there. A useful trick: practise the same E-shape barre at frets 5, 7, or 9 first — it\'s physically easier higher up. Build the muscle memory, then move it down. This is not cheating. It\'s smart sequencing.',
          },
          {
            type: 'chord',
            data: chords.Bm,
          },
          {
            type: 'text',
            body: 'Bm is the A-shape barre at fret 2. Barre all 6 strings with your index, then form the Am shape with your remaining fingers (or barre strings 2–4 with your ring finger at fret 4). Mute the low E and high e.\n\nBm appears constantly in Saosin\'s chord movement — it\'s the vi chord in D major, the ii chord in A major.',
          },
          {
            type: 'tip',
            body: 'Roll your index finger slightly back (toward the headstock) so the boney edge contacts the strings rather than the soft pad. Keep your elbow tucked in. The angle of your wrist matters more than raw finger strength.',
          },
        ],
      },
      {
        id: 'caged-3',
        title: 'CAGED in Context — Saosin\'s Chord Movement',
        difficulty: 'intermediate',
        estimatedMinutes: 15,
        practiceGoal: 'Identify at least two different CAGED shape positions for the same chord in a Saosin passage.',
        content: [
          {
            type: 'text',
            body: 'The payoff for learning CAGED: you can play the same chord in multiple positions on the neck without moving your left hand far. This is how guitarists create movement and texture within a single key — which is exactly what Saosin do throughout their self-titled record.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_10,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 16,
            label: 'Saosin — You\'re Not Alone (mm. 1–16, Guitar 1): CAGED shapes moving up the neck',
          },
          {
            type: 'callout',
            label: 'WHAT TO LOOK FOR',
            body: 'As you read this passage, identify which CAGED shape each chord cluster belongs to. Notice how the same harmonic content appears in different positions. This is CAGED in action — not as theory, but as practical navigation.',
          },
          {
            type: 'tip',
            body: 'From Hofsess: "Once you know the EAD shapes for C and F, you can apply musical logic — the same shapes for D are just 2 frets higher, for G just 2 more frets after that." The whole neck becomes predictable.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE 3: MAJOR SCALE ─────────────────────────────────────────────────────
const majorScaleModules: Module[] = [
  {
    id: 'major-scale-theory',
    title: 'The Major Scale',
    subtitle: 'The DNA of every chord, key, and mode you\'ll ever encounter',
    stage: 'major-scale',
    difficulty: 'intermediate',
    estimatedMinutes: 40,
    icon: '📐',
    description: 'The major scale is not a pattern to memorize. It\'s the blueprint for understanding why chords work together, what key a Delta Sleep song is in, and how to navigate the fretboard with intent rather than guesswork.',
    scaleData: aMajorScale,
    lessons: [
      {
        id: 'major-scale-theory-1',
        title: 'The Formula — and Why It Matters',
        difficulty: 'intermediate',
        estimatedMinutes: 10,
        practiceGoal: 'Build A major scale from the formula WWHWWWH and name all 7 notes.',
        content: [
          {
            type: 'text',
            body: 'The major scale is built from a specific pattern of **whole steps (W)** and **half steps (H)**:\n\n**W W H W W W H**\n\nStarting from any note and following this formula gives you the major scale in that key.\n\nA major: A → B → C# → D → E → F# → G# → A\n\nYou already know this formula conceptually. This lesson is about connecting it to the fretboard so it stops being abstract.',
          },
          {
            type: 'callout',
            label: 'WHY THIS UNLOCKS EVERYTHING',
            body: 'Every chord in a key is built from scale degrees of the major scale. In any major key:\n• Chords I, IV, V are major\n• Chords ii, iii, vi are minor\n• Chord vii° is diminished\n\nThis is universal. Delta Sleep songs in D major? D, G, A are major. Bm, Em, F#m are minor. That\'s it. That\'s the whole harmonic map.',
          },
          {
            type: 'tip',
            body: 'Sing the scale as you play it: "Do Re Mi Fa Sol La Ti Do." Each syllable is a scale degree 1–7. Connecting your ear to the fretboard is what separates players who understand music from players who execute patterns.',
          },
        ],
      },
      {
        id: 'major-scale-positions',
        title: 'A Major Scale — 3 CAGED Positions',
        difficulty: 'intermediate',
        estimatedMinutes: 20,
        practiceGoal: 'Play all 3 CAGED-mapped positions of the A major scale up and down at 80 BPM.',
        content: [
          {
            type: 'text',
            body: 'We learn scales in CAGED positions — not arbitrary "boxes." Each position is one of the three EAD shapes. The same scale, different area of the fretboard. Eventually you connect all three into one continuous map of the neck.',
          },
          {
            type: 'scale',
            label: 'A Major Scale — E-shape, A-shape, D-shape positions',
            data: aMajorScale,
          },
          {
            type: 'tab',
            label: 'E-shape position — Two Octaves Up and Down',
            data: makeTab([
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 7],
              [null, null, null, null, 5, null],
              [null, null, null, null, 7, null],
              [null, null, null, 4, null, null],
              [null, null, null, 6, null, null],
              [null, null, null, 7, null, null],
              [null, null, 4, null, null, null],
              [null, null, 6, null, null, null],
              [null, null, 7, null, null, null],
              [null, 4, null, null, null, null],
              [null, 5, null, null, null, null],
              [null, 7, null, null, null, null],
              [5, null, null, null, null, null],
              [7, null, null, null, null, null],
            ], 80),
          },
          {
            type: 'callout',
            label: 'PRACTICE STRATEGY',
            body: 'One position per week before connecting them. Metronome. Start at 60 BPM, increase by 5 only when you play through 3 consecutive times without errors. Rushing ahead is the enemy of actual learning.',
          },
          {
            type: 'tip',
            body: 'As you play each note, say its name out loud: "A, B, C#, D..." This is slow and feels pointless. Do it anyway for two weeks. It\'s building a fretboard map that will pay dividends for years.',
          },
        ],
      },
      {
        id: 'major-scale-context',
        title: 'The Scale in Delta Sleep Context',
        difficulty: 'intermediate',
        estimatedMinutes: 10,
        practiceGoal: 'Identify the key and scale degrees of a 4-bar Delta Sleep phrase by ear and by reading the tab.',
        content: [
          {
            type: 'text',
            body: 'Theory becomes real when you see it in music you already care about. View To A Fill sits primarily in a major tonality — the melodic content flows from the major scale. What you\'re learning isn\'t abstract: it\'s the underlying structure of how these songs are constructed.',
          },
          {
            type: 'gtpTab',
            file: GTP.VIEW_TO_A_FILL,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 12,
            label: 'Delta Sleep — View To A Fill (mm. 1–12): Major scale melodic movement in context',
          },
          {
            type: 'tip',
            body: 'While reading this passage, try to identify the root note — which note feels like "home"? That\'s the tonic (scale degree 1). Everything else in the scale is defined relative to that note.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE 4: PENTATONIC ──────────────────────────────────────────────────────
const pentatonicModules: Module[] = [
  {
    id: 'minor-pentatonic',
    title: 'Minor Pentatonic Scale',
    subtitle: 'Five notes. The foundation of every lead guitar part in your record collection.',
    stage: 'pentatonic',
    difficulty: 'intermediate',
    estimatedMinutes: 45,
    icon: '⚡',
    description: 'The minor pentatonic is the most immediately useful scale on the guitar. It underlies Saosin\'s lead guitar work, the melodic phrases in Delta Sleep, and the emotional peaks in GoGo Penguin\'s improvisation. Five notes. Learn them in context.',
    scaleData: aMinorPentatonic,
    lessons: [
      {
        id: 'pentatonic-1',
        title: 'Box 1 — The E-Shape Position',
        difficulty: 'intermediate',
        estimatedMinutes: 15,
        practiceGoal: 'Play the E-shape minor pentatonic position fluently up and down at 90 BPM.',
        content: [
          {
            type: 'text',
            body: 'The minor pentatonic has 5 notes instead of 7 — we dropped the 2nd and 6th scale degrees, the "tension" notes. What\'s left sounds good over almost any chord in the key. This is why it\'s the first lead scale on every guitarist\'s journey.',
          },
          {
            type: 'callout',
            label: 'CAGED CONNECTION',
            body: 'The pentatonic positions map directly onto the CAGED shapes you already know (from Hofsess\'s system). The E-shape pentatonic position sits over the E-shape chord. This is not a coincidence — it\'s how the fretboard is organized. Every scale lives inside a CAGED zone.',
          },
          {
            type: 'scale',
            label: 'A Minor Pentatonic — All 5 CAGED Positions',
            data: aMinorPentatonic,
          },
          {
            type: 'tab',
            label: 'E-shape position — Two Octaves',
            data: makeTab([
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 8],
              [null, null, null, null, 5, null],
              [null, null, null, null, 7, null],
              [null, null, null, 5, null, null],
              [null, null, null, 7, null, null],
              [null, null, 5, null, null, null],
              [null, null, 7, null, null, null],
              [null, 5, null, null, null, null],
              [null, 8, null, null, null, null],
              [5, null, null, null, null, null],
              [8, null, null, null, null, null],
            ], 90),
          },
          {
            type: 'tip',
            body: 'The goal for this position is zero conscious thought — your fingers move automatically. You\'re not trying to "solo" yet. You\'re building the physical vocabulary. The music comes after the muscle memory.',
          },
        ],
      },
      {
        id: 'pentatonic-2',
        title: 'String Bending — the Voice of the Guitar',
        difficulty: 'intermediate',
        estimatedMinutes: 15,
        practiceGoal: 'Execute a clean whole-step bend on the B string at fret 7, hitting the target pitch.',
        content: [
          {
            type: 'text',
            body: 'Bending is what gives the guitar its vocal quality — the ability to inflect pitch. You push or pull the string sideways, stretching it to raise the pitch. A **half-step bend** raises pitch by one fret. A **whole-step bend** raises it by two.',
          },
          {
            type: 'callout',
            label: 'TECHNIQUE',
            body: 'When bending at fret 7 on the B string: use your ring finger to push the string upward. Let your index and middle fingers sit behind it on frets 5 and 6 — they provide leverage. The bend is driven by your forearm rotating, not just your wrist. Use multiple fingers or you\'ll strain.',
          },
          {
            type: 'tab',
            label: 'Whole-Step Bend — B string fret 7 to fret 9 pitch',
            data: makeTab([
              [null, null, null, null, 7, null],
              [null, null, null, null, 7, null],
              [null, null, null, null, 7, null],
            ], 80, 'bend'),
          },
          {
            type: 'tip',
            body: 'Tune your bends: fret 9 on the B string is where you\'re bending to. Play fret 9 first, remember the pitch, then bend from fret 7 up to match it. Bending to exact pitch is a skill. It takes weeks of daily practice to land consistently.',
          },
        ],
      },
      {
        id: 'pentatonic-3',
        title: 'Vibrato',
        difficulty: 'intermediate',
        estimatedMinutes: 15,
        practiceGoal: 'Apply controlled vibrato to a sustained note with consistent speed and width.',
        content: [
          {
            type: 'text',
            body: '**Wrist vibrato**: rotate your forearm and wrist, which pushes and pulls the string repeatedly. Like turning a small door handle in quick repeated motions. The pitch variation should be rhythmic — not random. Apply vibrato **after** you hit the note, not simultaneously.',
          },
          {
            type: 'callout',
            label: 'WHEN TO USE IT',
            body: 'Vibrato is punctuation, not filler. Use it on long notes — notes you sustain for half a beat or more. A short sixteenth-note doesn\'t need vibrato. A held bend at the end of a phrase does. Saosin\'s lead guitar is full of this distinction.',
          },
          {
            type: 'tab',
            label: 'Sustained note with vibrato — B string fret 7',
            data: makeTab([
              [null, null, null, null, 7, null],
              [null, null, null, null, 7, null],
              [null, null, null, null, 7, null],
            ], 60, 'vibrato'),
          },
          {
            type: 'tip',
            body: 'Three different vibratos: GoGo Penguin\'s guitarist uses a restrained jazz vibrato. Saosin\'s Beau McKee uses a wide, emotional rock vibrato. Delta Sleep\'s Devin uses minimal vibrato — the notes ring clean. All three are valid. Develop control, then develop character.',
          },
        ],
      },
    ],
  },
  {
    id: 'blues-scale',
    title: 'The Blues Scale',
    subtitle: 'One note changes everything',
    stage: 'pentatonic',
    difficulty: 'intermediate',
    estimatedMinutes: 20,
    icon: '🎵',
    description: 'The blues scale is the minor pentatonic plus one note — the b5, the "blue note." That single addition creates the tension and darkness behind post-hardcore\'s most emotional moments.',
    scaleData: aBluesScale,
    lessons: [
      {
        id: 'blues-scale-1',
        title: 'The Blue Note — Adding the b5',
        difficulty: 'intermediate',
        estimatedMinutes: 20,
        practiceGoal: 'Incorporate the blue note as a passing tone in improvisation over an Am vamp.',
        content: [
          {
            type: 'text',
            body: 'In A minor pentatonic, the blue note (Eb/D#) sits at fret 6 on the A string and fret 6 on the G string. It\'s dissonant — it creates tension. The technique is to **pass through it**: land on it briefly, then immediately move to a stable note above or below. The tension-then-resolution is the sound.',
          },
          {
            type: 'scale',
            label: 'A Blues Scale — E-shape position with blue note',
            data: aBluesScale,
          },
          {
            type: 'callout',
            label: 'THE RULE OF THE BLUE NOTE',
            body: 'The blue note is a passing tone — you generally don\'t rest on it. You use it as a chromatic approach note. Bend from fret 6 toward fret 7 on the G string for the most direct way to feel how it resolves. That bend is everywhere in post-hardcore and metalcore lead playing.',
          },
          {
            type: 'tab',
            label: 'Blue note as a passing tone',
            data: makeTab([
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 8],
              [null, null, null, null, 5, null],
              [null, null, null, null, 7, null],
              [null, null, null, 5, null, null],
              [null, null, null, 6, null, null],
              [null, null, null, 7, null, null],
              [null, null, 5, null, null, null],
              [null, null, 7, null, null, null],
            ], 80),
          },
          {
            type: 'tip',
            body: 'The blue note appears in Saosin\'s lead guitar moments — not as a sustained note, but as that slight harmonic tension that makes their melodic lines feel more urgent than clean pentatonic runs. Listen for it on Voices and Follow and Feel.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE 5: LICKS LIBRARY ───────────────────────────────────────────────────
const licksModules: Module[] = [
  {
    id: 'delta-sleep-licks',
    title: 'Delta Sleep Lick Studies',
    subtitle: 'Real passages — not abstract exercises',
    stage: 'licks',
    difficulty: 'intermediate',
    estimatedMinutes: 45,
    icon: '🔥',
    description: 'Every lick here is extracted from an actual Delta Sleep recording. You\'re not learning "a pentatonic run" — you\'re learning how Devin Yüceil and Glen Hodgson construct melodic phrases. The theory concepts are anchored in passages you can play back and hear in context.',
    lessons: [
      {
        id: 'ds-lick-1',
        title: 'Delta Sleep — Hotel 24: Intro Arpeggio Pattern',
        difficulty: 'intermediate',
        estimatedMinutes: 12,
        practiceGoal: 'Play the Hotel 24 intro arpeggio pattern at 80% speed cleanly, letting every note ring.',
        content: [
          {
            type: 'text',
            body: 'Hotel 24 opens at 142 BPM with an arpeggio pattern that exemplifies the Delta Sleep approach: individual notes picked cleanly, each one ringing into the next, creating a shimmering harmonic wash. This is fingerpicking or very controlled flat-picking — the notes must not blur together accidentally, but must ring deliberately.',
          },
          {
            type: 'gtpTab',
            file: GTP.HOTEL_24,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 8,
            label: 'Delta Sleep — Hotel 24 (mm. 1–8, Devin Yüceil): Arpeggiated intro — let notes ring',
          },
          {
            type: 'callout',
            label: 'TECHNIQUE NOTE',
            body: '142 BPM for a clean arpeggio pattern requires deliberate left-hand fretting — press before picking, release cleanly after the note passes. The "let ring" texture requires that your fretting hand not accidentally mute strings when shifting. This is a patience exercise before it\'s a speed exercise.',
          },
          {
            type: 'tip',
            body: 'Practise at 70 BPM first. Set alphaTab\'s tempo slider to 50% — the component above lets you slow it down. Learn the fingering at a tempo where every note is clear. Speed follows accuracy, never the reverse.',
          },
        ],
      },
      {
        id: 'ds-lick-2',
        title: 'Delta Sleep — View To A Fill: Melodic Single-Note Line',
        difficulty: 'intermediate',
        estimatedMinutes: 12,
        practiceGoal: 'Play the View To A Fill melody cleanly at 70 BPM, naming the scale you\'re using.',
        content: [
          {
            type: 'text',
            body: 'View To A Fill (81 BPM — one of Delta Sleep\'s slower songs) contains clear single-note melodic lines that sit squarely within major scale positions. This is the theory becoming music: you can hear exactly which scale degrees are being emphasised, and see how phrase structure (call and response) works in a real context.',
          },
          {
            type: 'gtpTab',
            file: GTP.VIEW_TO_A_FILL,
            trackIndex: 1,
            measureStart: 17,
            measureEnd: 28,
            label: 'Delta Sleep — View To A Fill (mm. 17–28, Glen Hodgson): Major scale melodic phrasing',
          },
          {
            type: 'tip',
            body: 'Identify the root note of this passage — which note does the melody keep returning to or resolving onto? That\'s the tonic. Build the CAGED position around that note, and you\'ll see the scale shape the melody lives in.',
          },
        ],
      },
      {
        id: 'ds-lick-3',
        title: 'Delta Sleep — The Detail: Interplay Between Two Guitars',
        difficulty: 'intermediate',
        estimatedMinutes: 12,
        practiceGoal: 'Play the Guitar 1 part of The Detail mm. 1–8 cleanly, then identify what Guitar 2 adds harmonically.',
        content: [
          {
            type: 'text',
            body: 'The Detail (112 BPM) features clear two-guitar interplay — one guitar playing the harmonic foundation, the other adding melodic colour. This is how Delta Sleep create that full-band density with just two guitars. Learning to hear and play individual parts in a two-guitar arrangement is a crucial skill.',
          },
          {
            type: 'gtpTab',
            file: GTP.THE_DETAIL,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 8,
            label: 'Delta Sleep — The Detail (mm. 1–8, Devin Yüceil): Guitar 1 harmonic foundation',
          },
          {
            type: 'gtpTab',
            file: GTP.THE_DETAIL,
            trackIndex: 1,
            measureStart: 1,
            measureEnd: 8,
            label: 'Delta Sleep — The Detail (mm. 1–8, Glen Hodgson): Guitar 2 melodic layer',
          },
          {
            type: 'callout',
            label: 'WHAT TO NOTICE',
            body: 'Both parts use the same CAGED zones and the same scale — they\'re harmonically compatible because they come from the same key. The interplay isn\'t random; it\'s two voices moving independently within a shared harmonic frame. That\'s music theory in action.',
          },
        ],
      },
      {
        id: 'ds-lick-4',
        title: 'Delta Sleep — The Softest Touch: Fingerpick Texture',
        difficulty: 'intermediate',
        estimatedMinutes: 9,
        practiceGoal: 'Fingerpick mm. 1–8 of The Softest Touch cleanly, letting all notes ring through.',
        content: [
          {
            type: 'text',
            body: 'The Softest Touch (128 BPM, same tempo as its time signature numerator for a reason) uses fingerpicking to create a transparent, layered texture. Individual notes need space to breathe. This is Delta Sleep\'s quiet-intensity approach — not loud, but precise and full.',
          },
          {
            type: 'gtpTab',
            file: GTP.SOFTEST_TOUCH,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 12,
            label: 'Delta Sleep — The Softest Touch (mm. 1–12, Devin Yüceil): Fingerpick clarity exercise',
          },
          {
            type: 'tip',
            body: 'If you\'re using a pick, practise economy picking — down-pick strings going away from you, up-pick strings coming back. For arpeggio patterns like this, fingerpicking (thumb on bass strings, fingers on treble strings) is often cleaner and more musical.',
          },
        ],
      },
    ],
  },
  {
    id: 'saosin-licks',
    title: 'Saosin Lick Studies',
    subtitle: 'Post-hardcore melody and metalcore energy — applied pentatonic and major scale',
    stage: 'licks',
    difficulty: 'intermediate',
    estimatedMinutes: 40,
    icon: '⚡',
    description: 'Saosin\'s self-titled record is a masterclass in melodic post-hardcore guitar. Every lick here shows how the scales you\'ve learned — major and minor pentatonic — translate into the kind of lead playing that made this record matter.',
    lessons: [
      {
        id: 'saosin-lick-1',
        title: 'Saosin — Voices: The Main Riff',
        difficulty: 'intermediate',
        estimatedMinutes: 12,
        practiceGoal: 'Play the Voices main riff accurately at 80% tempo with correct alternate picking.',
        content: [
          {
            type: 'text',
            body: 'Voices opens with a riff that sits entirely within a pentatonic framework — but the rhythm is what makes it. At 180 BPM, the picking needs to be alternate (down-up-down-up) throughout. The riff is not technically complex; it\'s rhythmically demanding. Nail the timing before you worry about speed.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_04,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 16,
            label: 'Saosin — Voices (mm. 1–16, Guitar 1): Main riff — pentatonic framework, alternate picking',
          },
          {
            type: 'callout',
            label: 'PICKING MECHANICS',
            body: 'Alternate picking means strict down-up-down-up regardless of string changes. Your pick angle and wrist tension matter here — too stiff and you\'ll get stuck. Rest your picking-hand palm lightly on the bridge (palm muting position) for stability at this tempo.',
          },
          {
            type: 'tip',
            body: 'Use the tempo slider in the tab viewer above to slow this to 50–60% speed first. 180 BPM feels impossible cold — 90–100 BPM feels manageable. Build from there in 10 BPM increments, only moving up when the current tempo is completely clean.',
          },
        ],
      },
      {
        id: 'saosin-lick-2',
        title: 'Saosin — Come Close: Quiet-Loud Technique',
        difficulty: 'intermediate',
        estimatedMinutes: 14,
        practiceGoal: 'Play the Come Close intro through to the first loud section, demonstrating the dynamic contrast.',
        content: [
          {
            type: 'text',
            body: 'Come Close (184 BPM) exemplifies the post-hardcore quiet-loud architecture: sparse, clean intro that builds tension, then an explosive chorus. The guitar technique shifts dramatically between sections — what changes is not the notes, but the attack, the palm muting, and the strumming intensity.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_07,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 20,
            label: 'Saosin — Come Close (mm. 1–20, Guitar 1): Quiet intro → explosive chorus dynamic shift',
          },
          {
            type: 'callout',
            label: 'THE DYNAMIC ARCHITECTURE',
            body: 'Notice where the texture changes in these 20 bars. The chord shapes don\'t change radically — the right-hand technique does. Light pick attack + clean tone = quiet. Full strum + harder attack + slight gain = loud. The left hand stays relatively stable; the right hand drives the dynamics.',
          },
          {
            type: 'tip',
            body: 'Record yourself playing this. If the quiet and loud sections don\'t feel dramatically different in your recording, widen the gap. The emotional impact of a post-hardcore song depends entirely on that contrast being real — not slightly different, but night-and-day different.',
          },
        ],
      },
      {
        id: 'saosin-lick-3',
        title: 'Saosin — I Never Wanted To: Lead Melodic Line',
        difficulty: 'intermediate',
        estimatedMinutes: 14,
        practiceGoal: 'Play the I Never Wanted To lead melody in mm. 1–16, identifying which scale it draws from.',
        content: [
          {
            type: 'text',
            body: 'I Never Wanted To (130 BPM — Saosin\'s slowest on the record) features their most melodic guitar work. The lead lines here are clearly constructed from minor pentatonic and natural minor scales — you can hear the scale degrees, hear where the phrases start and end, hear the targeting of chord tones.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_08,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 16,
            label: 'Saosin — I Never Wanted To (mm. 1–16, Guitar 1): Melodic lead — minor pentatonic/natural minor',
          },
          {
            type: 'tip',
            body: 'This song has 4 guitar tracks. Guitar 1 here is the lead melody. Try switching the track index in the component to see Guitar 2 (harmony), Guitar 3 (rhythm), and Guitar 4 (additional parts). Hearing how the layers relate is the best ear training you can do.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE 6: IMPROVISATION ───────────────────────────────────────────────────
const improvisationModules: Module[] = [
  {
    id: 'improv-fundamentals',
    title: 'The Art of Improvisation',
    subtitle: 'Connecting everything into free musical expression',
    stage: 'improvisation',
    difficulty: 'advanced',
    estimatedMinutes: 55,
    icon: '🎭',
    description: 'Improvisation is not chaos — it\'s structured freedom. You\'ve built the vocabulary. Now we talk about phrasing, listening, silence, targeting, and how to tell a story with the notes you already know.',
    lessons: [
      {
        id: 'improv-1',
        title: 'Silence Is a Note',
        difficulty: 'advanced',
        estimatedMinutes: 10,
        practiceGoal: 'Improvise for 60 seconds using deliberate pauses of at least 1 second between phrases.',
        content: [
          {
            type: 'text',
            body: 'Amateur improvisers fill every beat with notes. Professional improvisers know that **silence creates tension** and makes the notes that follow hit harder. The rest is not emptiness — it\'s space. Space invites the listener in.',
          },
          {
            type: 'callout',
            label: 'THE DELTA SLEEP LESSON',
            body: 'Listen to View To A Fill again. Count the space between melodic phrases. Delta Sleep don\'t fill every bar — they let single phrases breathe over several bars of harmony. That restraint is compositional sophistication, not simplicity.',
          },
          {
            type: 'gtpTab',
            file: GTP.VIEW_TO_A_FILL,
            trackIndex: 1,
            measureStart: 1,
            measureEnd: 16,
            label: 'Delta Sleep — View To A Fill (mm. 1–16, Glen Hodgson): Count the space between phrases — where are the rests?',
          },
          {
            type: 'tip',
            body: 'Exercise: 2 minutes over a Delta Sleep-style Am vamp. You\'re allowed only 5 licks. Five. Force yourself to listen and breathe between each one. Notice how much more intentional each phrase feels when you\'re not filling space reflexively.',
          },
        ],
      },
      {
        id: 'improv-2',
        title: 'Targeting Chord Tones',
        difficulty: 'advanced',
        estimatedMinutes: 15,
        practiceGoal: 'Land on the root note of each chord change on the downbeat in a 4-chord progression.',
        content: [
          {
            type: 'text',
            body: 'The difference between "playing over chords" and "playing with chords" is **chord tone targeting**. When the chord changes to D, land on a D note. When it resolves to A, land on A. The pentatonic scale contains plenty of chord tones near every position.',
          },
          {
            type: 'callout',
            label: 'THE FRAMEWORK (from Hofsess — CAGED Unlocked)',
            body: 'The CAGED system reveals which notes within each pentatonic position are chord tones. The notes highlighted as "root" in your fretboard visualizer are where to land. Non-chord tones add tension — chord tones resolve it. Control that tension deliberately.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_05,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 16,
            label: 'Saosin — Finding Home (mm. 1–16): Chord tone resolution in a slower context (100 BPM)',
          },
          {
            type: 'tip',
            body: 'Set a backing track in Am. Your only rule: land on A on beat 1 of every bar. Everything else in between is free. Once that feels natural, extend the rule: land on the appropriate root note of whichever chord is playing at the time.',
          },
        ],
      },
      {
        id: 'improv-3',
        title: 'Call and Response Phrasing',
        difficulty: 'advanced',
        estimatedMinutes: 15,
        practiceGoal: 'Play a 4-bar phrase with clear question (bars 1–2) and answer (bars 3–4) structure.',
        content: [
          {
            type: 'text',
            body: 'Music, like language, has questions and answers. A **call** creates tension — it often ends on a non-root note, or with a bend that doesn\'t resolve. A **response** resolves it — it ends on the root or a stable chord tone.\n\nEvery Delta Sleep melody does this. Every Saosin guitar solo does this. It\'s the most fundamental structure of musical communication.',
          },
          {
            type: 'text',
            body: 'Listen to GoGo Penguin\'s acoustic recordings — the piano and guitar call and respond constantly. Jazz musicians treat this as the primary grammar of improvisation. It\'s worth applying to your pentatonic vocabulary even at this stage.',
          },
          {
            type: 'callout',
            label: 'PRACTICAL EXERCISE',
            body: 'Play your favourite lick from the Delta Sleep or Saosin studies above (the call). Then answer it with a simple resolving phrase ending on A. The answer should feel like it "replies" — simpler, lower, more settled. Record yourself. Listen back. If it doesn\'t sound like a conversation, adjust until it does.',
          },
          {
            type: 'tip',
            body: 'Steal phrasing from vocalists, not guitarists. Vocalists have the clearest call-and-response structure because words have natural phrase endings. Pick any vocal melody from the music you love and translate just the phrase structure — not the notes, the arc of tension and release.',
          },
        ],
      },
      {
        id: 'improv-4',
        title: 'The Only Rule That Matters',
        difficulty: 'advanced',
        estimatedMinutes: 15,
        practiceGoal: 'Record a 2-minute improvisation focused on feeling. Identify the strongest 8 bars.',
        content: [
          {
            type: 'text',
            body: 'You now have scales, CAGED positions, licks, technique, and theory. Here is the final truth: **none of it matters if you\'re not saying something**. The greatest guitarists are great communicators. They make you feel something — regardless of genre, tempo, or technical demand.',
          },
          {
            type: 'callout',
            label: 'THE FINAL LESSON',
            body: 'Every skill in this curriculum was in service of one thing: giving you the freedom to express yourself without thinking about the mechanics. When you can play the E-shape pentatonic with your eyes closed, when bends feel automatic, when you\'re listening to the harmony instead of watching your hands — that\'s when improvisation becomes real.\n\nPractise is building the instrument. Improvisation is playing it.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_05,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 34,
            label: 'Saosin — Finding Home (full, 100 BPM): Use this as a backing reference. Study the harmony, then play freely over it.',
          },
          {
            type: 'tip',
            body: 'Daily practice going forward: 10 min technique (scales, bends, CAGED shapes), 10 min working a specific lick or song section from the tab studies, 10 min free improvisation over a backing track. Every session. This is the compound interest of musicianship.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE 7: MODES & COLOURS ─────────────────────────────────────────────────
const modesModules: Module[] = [
  {
    id: 'dorian-mode',
    title: 'Dorian Mode',
    subtitle: 'Minor but searching — the sound behind Delta Sleep\'s harmonic complexity',
    stage: 'modes',
    difficulty: 'intermediate',
    estimatedMinutes: 30,
    icon: '🌒',
    description: 'Dorian is natural minor with a raised 6th. That one note shifts the emotional quality from "dark and resigned" to "dark but questioning." It\'s the mode behind Delta Sleep\'s most harmonically ambiguous moments.',
    scaleData: dorianScale,
    lessons: [
      {
        id: 'dorian-1',
        title: 'What Makes Dorian Sound Like Dorian',
        difficulty: 'intermediate',
        estimatedMinutes: 10,
        practiceGoal: 'Hear the difference between A natural minor and A Dorian by playing both over an Am drone.',
        content: [
          {
            type: 'text',
            body: 'A natural minor: A B C D E **F** G\nA Dorian:       A B C D E **F#** G\n\nOne note. The F# — the major 6th — is the signature of Dorian. Play F natural, then F# over an Am chord and feel the difference. The F# opens upward rather than sinking. It\'s the same reason certain Delta Sleep chord progressions feel like they\'re always about to resolve somewhere unexpected.',
          },
          {
            type: 'callout',
            label: 'WHERE YOU HEAR IT',
            body: 'Delta Sleep songs with that "almost major, not quite minor" harmonic ambiguity are often using Dorian tonality or Dorian-flavoured chord progressions. It\'s also the mode behind GoGo Penguin\'s jazz-informed harmonies — that searching quality that defines their sound.',
          },
          {
            type: 'scale',
            label: 'A Dorian — 2 CAGED positions',
            data: dorianScale,
          },
          {
            type: 'tip',
            body: 'The trick to sounding Dorian rather than just minor pentatonic: **emphasise the F#**. Land on it. Resolve to it. Let it ring. That note is what signals "Dorian" to the listener\'s ear. Without it you\'re just playing in A minor.',
          },
        ],
      },
      {
        id: 'dorian-2',
        title: 'Dorian in Context — Delta Sleep Harmonic Language',
        difficulty: 'intermediate',
        estimatedMinutes: 10,
        practiceGoal: 'Identify Dorian-flavoured passages in Delta Sleep by ear and by reading the tab.',
        content: [
          {
            type: 'text',
            body: 'El Pastor (141 BPM) contains passages where the harmony shifts between clearly major and clearly minor in ways that are harder to categorize — this is the Dorian effect. The chord progressions borrow from Dorian\'s raised 6th without committing fully to either major or minor.',
          },
          {
            type: 'gtpTab',
            file: GTP.EL_PASTOR,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 16,
            label: 'Delta Sleep — El Pastor (mm. 1–16, Glen): Dorian-influenced harmonic movement',
          },
          {
            type: 'tip',
            body: 'While reading this passage, look for any F# notes (in whatever key they appear as the major 6th). Those are the Dorian signature moments — the notes that create ambiguity between the expected minor sound and something brighter.',
          },
        ],
      },
      {
        id: 'dorian-3',
        title: 'Harmonic Minor: Cinematic Darkness',
        difficulty: 'intermediate',
        estimatedMinutes: 10,
        practiceGoal: 'Play A harmonic minor and identify the augmented 2nd interval by ear.',
        content: [
          {
            type: 'text',
            body: 'Harmonic minor raises the 7th degree of natural minor, creating a dramatic **augmented 2nd interval** (3 semitones) between the 6th and 7th scale degrees. In A harmonic minor, that\'s F → G#. That leap is what gives metalcore breakdowns, August Burns Red\'s more cinematic passages, and darker Saosin moments their sense of inevitability.',
          },
          {
            type: 'callout',
            label: 'THE AUGMENTED 2ND',
            body: 'F → G# is a step that\'s too large for a normal scale step — your ear hears it as exotic, slightly unstable, urgent. August Burns Red use this in their heavier sections. It\'s not accidental — it\'s a deliberate harmonic choice that creates that "classic metalcore" tension before a release.',
          },
          {
            type: 'scale',
            label: 'A Harmonic Minor',
            data: harmonicMinorScale,
          },
          {
            type: 'tab',
            label: 'Harmonic minor run — the augmented 2nd at frets 6→8 on B string',
            data: makeTab([
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 7],
              [null, null, null, null, null, 8],
              [null, null, null, null, 5, null],
              [null, null, null, null, 6, null],
              [null, null, null, null, 8, null],
              [null, null, null, 5, null, null],
              [null, null, null, 7, null, null],
              [null, null, null, 9, null, null],
              [null, null, 5, null, null, null],
              [null, null, 7, null, null, null],
              [null, null, 8, null, null, null],
            ], 85),
          },
          {
            type: 'tip',
            body: 'The jump from fret 6 to fret 8 on the B string (F → G#) is the augmented 2nd. It feels slightly awkward — that discomfort is the sound itself. Lean into it.',
          },
        ],
      },
    ],
  },
  {
    id: 'phrygian-lydian',
    title: 'Phrygian & Lydian',
    subtitle: 'Dark threat and floating dreams',
    stage: 'modes',
    difficulty: 'advanced',
    estimatedMinutes: 35,
    icon: '🌗',
    description: 'Phrygian has the darkest, most threatening sound in Western music. Lydian has the most open, floating, dream-like quality. Together they give you the full spectrum from August Burns Red breakdown riffs to Deftones atmospheric sections.',
    scaleData: phrygianScale,
    lessons: [
      {
        id: 'phrygian-1',
        title: 'Phrygian — The Dark Mode',
        difficulty: 'advanced',
        estimatedMinutes: 15,
        practiceGoal: 'Play E Phrygian from memory and compose a 4-bar riff using the b2 (F natural) as the signature move.',
        content: [
          {
            type: 'text',
            body: 'Phrygian is natural minor with a **lowered 2nd** (b2). In E Phrygian, that\'s F natural — one fret above the root. That half-step motion E → F is the most tension-laden interval in Western music. It signals threat, urgency, darkness.\n\nThis is the mode behind August Burns Red\'s heavier riffs — that E→F half-step is the defining gesture.',
          },
          {
            type: 'callout',
            label: 'WHERE YOU HEAR IT',
            body: 'August Burns Red use Phrygian and Phrygian dominant extensively in their heavier sections — that menacing quality before breakdowns. Deftones use it for atmospheric menace in sections of White Pony. It\'s also the basis of flamenco and Middle Eastern music. The E→F half-step is universal in its darkness.',
          },
          {
            type: 'scale',
            label: 'E Phrygian — open and fret-7 positions',
            data: phrygianScale,
          },
          {
            type: 'tab',
            label: 'Phrygian riff — half-step tension E→F',
            data: makeTab([
              [null, null, null, null, null, 0],
              [null, null, null, null, null, 1],
              [null, null, null, null, null, 0],
              [null, null, null, null, 2, null],
              [null, null, null, null, null, 0],
              [null, null, null, null, null, 1],
              [null, null, null, null, null, 3],
              [null, null, null, null, null, 0],
            ], 80),
          },
          {
            type: 'tip',
            body: 'The E → F move is everything in Phrygian. Accent it. Slow it down. Let the F ring before resolving back to E. That half-step resolution is the entire emotional payload of the mode — one semitone, maximum tension.',
          },
        ],
      },
      {
        id: 'lydian-1',
        title: 'Lydian — The Dream Mode',
        difficulty: 'advanced',
        estimatedMinutes: 20,
        practiceGoal: 'Play G Lydian and identify the #4 (C#). Improvise a 4-bar phrase that floats and never fully resolves.',
        content: [
          {
            type: 'text',
            body: 'Lydian is major with a **raised 4th** (#4). In G Lydian, C# instead of C natural. The #4 creates a bright, suspended, floating quality — nothing wants to resolve. It sounds like being in two places at once.\n\nThis is the mode behind Deftones\' atmospheric, weightless guitar moments — "Around the Fur" era Stephen Carpenter at his most ethereal.',
          },
          {
            type: 'callout',
            label: 'WHERE YOU HEAR IT',
            body: 'Deftones\' atmospheric intros and outros frequently use Lydian or Lydian-influenced chord voicings — that sense of hovering, of unresolved beauty. GoGo Penguin also touches Lydian tonality in their more spacious moments. When a passage makes you feel like the floor has disappeared, it\'s probably Lydian.',
          },
          {
            type: 'scale',
            label: 'G Lydian',
            data: lydianScale,
          },
          {
            type: 'tab',
            label: 'Lydian arpeggio run — the #4 (C#) creating float',
            data: makeTab([
              [null, null, null, null, null, 3],
              [null, null, null, null, 5, null],
              [null, null, null, 4, null, null],
              [null, null, 2, null, null, null],
              [null, null, null, 4, null, null],
              [null, null, null, null, 5, null],
              [null, null, null, null, null, 5],
              [null, null, null, null, 7, null],
              [null, null, null, 4, null, null],
              [null, null, 5, null, null, null],
            ], 75, 'hammer-on'),
          },
          {
            type: 'tip',
            body: 'The C# (fret 4 on the G string in this position) is the #4 — the Lydian signature. Where major scale would have C natural (resolving cleanly), C# refuses to settle. Emphasise it. Land on it and sustain. The unresolution is doing the emotional work.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE 8: EMO & MATH ROCK ─────────────────────────────────────────────────
const emoMathModules: Module[] = [
  {
    id: 'emo-open-voicings',
    title: 'Open Voicings — The Harmonic Language of Math/Emo',
    subtitle: 'Sus2, add9, maj7 — the chords that shimmer instead of just sounding',
    stage: 'emo-math',
    difficulty: 'intermediate',
    estimatedMinutes: 40,
    icon: '🥀',
    description: 'Delta Sleep and Saosin don\'t use plain open chords — they use extended voicings where fretted notes ring against open strings, creating harmonic shimmer. Trevor Wong\'s standard-tuning approach and Stephen Hazel\'s math rock chord vocabulary give you the toolkit.',
    lessons: [
      {
        id: 'emo-chords-1',
        title: 'Sus2, Add9, and the Open String Effect',
        difficulty: 'intermediate',
        estimatedMinutes: 14,
        practiceGoal: 'Voice Asus2, Dsus2, Cadd9, and Em7 cleanly with all open strings ringing.',
        content: [
          {
            type: 'text',
            body: 'These chords replace or omit the 3rd degree — making them harmonically ambiguous (neither clearly major nor minor). Open strings ring against fretted notes at different tension points, creating that characteristic shimmer. This is the sound of Delta Sleep\'s clean passages and every Midwest emo record you\'ve heard.',
          },
          {
            type: 'chordGroup',
            label: 'Core Emo/Math Voicings',
            chords: [chords.Asus2, chords.Dsus2, chords.Cadd9, chords.Em7open],
          },
          {
            type: 'callout',
            label: 'WHY THESE WORK (Stephen Hazel — Math Rock Essentials)',
            body: 'Suspended chords replace the 3rd with the 2nd or 4th — neither major nor minor. Add9 chords add the 9th above the octave without removing any notes. Both types exploit open string resonance in standard tuning. The guitar naturally rings sympathetically when notes share harmonics, and these voicings are designed to maximise that.',
          },
          {
            type: 'gtpTab',
            file: GTP.CAMP_ADVENTURE,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 12,
            label: 'Delta Sleep — Camp Adventure (mm. 1–12): Sus2 and add9 voicings in context (68 BPM)',
          },
          {
            type: 'tip',
            body: 'Let every note ring. In this style, the accumulating overtones between fretted and open strings are the texture — not noise to eliminate. Don\'t mute between chord changes. Let them blur slightly. That smear is intentional.',
          },
        ],
      },
      {
        id: 'emo-chords-2',
        title: 'Extended Colour Chords — Fmaj7, Gadd9, D/F#',
        difficulty: 'intermediate',
        estimatedMinutes: 12,
        practiceGoal: 'Voice Fmaj7, Gadd9, and D/F# cleanly and use them in a stepwise bass progression.',
        content: [
          {
            type: 'text',
            body: 'Beyond the basic sus2 and add9 chords, math rock uses extensions with 7ths and bass movement. D/F# (D chord with F# in the bass) creates a descending bass line: G → F# → E → C. That stepwise bass motion is more melody than chord progression — it\'s how Delta Sleep progressions feel like they\'re going somewhere even when they\'re just four chords.',
          },
          {
            type: 'chordGroup',
            label: 'Extended Colour Chords',
            chords: [chords.Fmaj7, chords.G5add9, chords.DaddB, chords.Cmaj7],
          },
          {
            type: 'tab',
            label: 'Descending bass movement — G to Cadd9',
            data: makeTab([
              [3, 2, 0, 0, 3, 3],
              [3, 2, 0, 0, 3, 3],
              [2, -1, 0, 2, 3, 2],
              [2, -1, 0, 2, 3, 2],
              [0, 2, 2, 0, 3, 0],
              [0, 2, 2, 0, 3, 0],
              [-1, 3, 2, 0, 3, 0],
              [-1, 3, 2, 0, 3, 0],
            ], 65),
          },
          {
            type: 'tip',
            body: 'When playing D/F#, the F# bass note on the low E string (fret 2) must be audible and clear. That bass movement G F# E C is what makes the progression feel like it\'s going somewhere emotionally — two things happening simultaneously: chord changes and a melody in the bass.',
          },
        ],
      },
      {
        id: 'emo-chords-3',
        title: 'Seventh Chord Voicings for Math Rock',
        difficulty: 'intermediate',
        estimatedMinutes: 14,
        practiceGoal: 'Play a Maj7–m7–Maj7–m9 progression using the shell voicing shapes from Hazel\'s method.',
        content: [
          {
            type: 'text',
            body: 'Extended 7th chords are everywhere in math rock — they add harmonic colour without the dissonance of full 9ths or 11ths. Maj7 has a wistful, half-resolved quality. Minor 7 is darker but still open. These voicings work best as **shell voicings** — root, 3rd, and 7th only, omitting the 5th for clarity.',
          },
          {
            type: 'chordGroup',
            label: 'Math Rock 7th/Extended Voicings',
            chords: [chords.Em11, chords.Cmaj7, chords.sparkle, chords.AFchord],
          },
          {
            type: 'callout',
            label: 'THE SPARKLE CHORD (from Hazel)',
            body: 'Cmaj7#11 (the "sparkle" chord) is the math rock signature: a major 7th, a raised 4th, and open strings all ringing. It doesn\'t resolve — it **shimmers**. American Football built their sound on this exact texture. Let it ring for 2–3 seconds before moving. The space is part of the chord.',
          },
          {
            type: 'gtpTab',
            file: GTP.LAKE_SPRINKLE,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 12,
            label: 'Delta Sleep — Lake Sprinkle Sprankle (mm. 1–12, Guitar 1): Extended chord voicings in practice',
          },
          {
            type: 'tip',
            body: 'From Hazel: "Shell voicings work well with distortion and are great for chord-based riffs, emphasising the key notes of a chord without the muddiness of full voicings." Seventh chord shells also transfer from rhythm to lead playing — you\'re targeting the same chord tones.',
          },
        ],
      },
    ],
  },
  {
    id: 'math-rock-fundamentals',
    title: 'Math Rock Techniques',
    subtitle: 'Fingerpicking, tapping, odd time — the three pillars',
    stage: 'emo-math',
    difficulty: 'advanced',
    estimatedMinutes: 55,
    icon: '🔢',
    description: 'Math rock has three defining techniques (after Hazel): fingerpicking, finger tapping, and hybrid picking. Odd time signatures are the rhythmic framework. This module covers all three with real examples from Delta Sleep and Saosin.',
    lessons: [
      {
        id: 'math-1',
        title: 'Fingerpicking — The Primary Math Rock Texture',
        difficulty: 'advanced',
        estimatedMinutes: 15,
        practiceGoal: 'Fingerpick a Delta Sleep passage cleanly, thumb on bass strings, fingers on treble.',
        content: [
          {
            type: 'text',
            body: 'Fingerpicking is the most common technique in math rock — it allows precise control over which notes ring, simplifies string-skipping, and creates the transparent texture that defines the genre. Tim Collis (TTNG), Yvette Young (Covet), and Devin Yüceil (Delta Sleep) all use it as their primary approach.',
          },
          {
            type: 'callout',
            label: 'THE MATH ROCK FINGERPICKING PATTERN (Hazel)',
            body: 'Math rock guitarists typically begin each phrase from a lower note (often the root on a bass string), let it ring if it\'s open, then arpeggiate upward through the chord tones. Thumb handles the bass strings, index/middle/ring handle the treble strings. The bass note rings throughout the arpeggio, creating harmonic foundation.',
          },
          {
            type: 'gtpTab',
            file: GTP.SOFTEST_TOUCH,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 16,
            label: 'Delta Sleep — The Softest Touch (mm. 1–16): Fingerpick texture study — clarity and ring',
          },
          {
            type: 'gtpTab',
            file: GTP.HOTEL_24,
            trackIndex: 1,
            measureStart: 1,
            measureEnd: 12,
            label: 'Delta Sleep — Hotel 24 (mm. 1–12, Glen Hodgson): Second guitar fingerpick approach',
          },
          {
            type: 'tip',
            body: 'From Hazel: "An hour of concentrated practice is worth more than three hours of distracted practice." For fingerpicking, choose one specific aspect to focus on per session: right-hand position, thumb-finger coordination, or note clarity. Rotate focus systematically.',
          },
        ],
      },
      {
        id: 'math-2',
        title: 'Two-Hand Tapping — Cascading Arpeggios',
        difficulty: 'advanced',
        estimatedMinutes: 20,
        practiceGoal: 'Execute a clean 3-note-per-string tap arpeggio on a single string without buzzing.',
        content: [
          {
            type: 'text',
            body: 'Tapping in math rock is different from tapping in shred: it\'s less about speed, more about creating **cascading arpeggio textures** — notes rolling across strings in a pattern, like a harp. The technique: tap with the pad of your picking-hand middle finger (index holds the pick), hammer on from above the string with downward momentum.',
          },
          {
            type: 'text',
            body: 'Math rock tapping pioneers according to Hazel: Yvette Young (Covet), Dylan Mattheisen (Tiny Moving Parts), Tim Henson (Polyphia), Brock Benzel (Invalids). Each uses tapping for texture and harmony simultaneously — rhythm and lead at the same time, filling out a one-guitar band.',
          },
          {
            type: 'tab',
            label: 'Cascading tap arpeggio — fretting hand frets 5/7, tapping hand at fret 12',
            data: makeTab([
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 12],
              [null, null, null, null, null, 5],
              [null, null, null, null, 7, null],
              [null, null, null, null, 12, null],
              [null, null, null, null, 7, null],
              [null, null, null, 9, null, null],
              [null, null, null, 12, null, null],
              [null, null, null, 9, null, null],
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 9],
              [null, null, null, null, null, 5],
            ], 90, 'hammer-on'),
          },
          {
            type: 'callout',
            label: 'AMERICAN FOOTBALL — THE CANONICAL EXAMPLE',
            body: '"Never Meant" uses a clean-toned two-hand tap arpeggio that cascades across four strings. The effect is a shimmering waterfall of notes — not a speed display, but a texture. Mike Kinsella uses tapping as colour, not virtuosity. That distinction: use tapping to create a sound you can\'t get any other way, not to show technique.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_03,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 16,
            label: "Saosin — It's So Simple! (mm. 1–16, Guitar 1): Tapping in a post-hardcore context (200 BPM)",
          },
          {
            type: 'tip',
            body: 'From Hazel: pull-off with a slight sideways snap toward the floor as the tapping finger leaves the string — almost like plucking from the inside. A weak pull-off sounds muted. A proper one sounds as loud as a picked note. Practise pull-offs in isolation until they\'re consistent.',
          },
        ],
      },
      {
        id: 'math-3',
        title: 'Odd Time — 7/8 and 5/8',
        difficulty: 'advanced',
        estimatedMinutes: 20,
        practiceGoal: 'Clap and feel a 7/8 bar, then play the Delta Sleep example at 60% tempo without losing the pulse.',
        content: [
          {
            type: 'text',
            body: 'Odd time signatures create the ground-shifting feeling that defines math rock. 4/4 has four quarter-note beats. **7/8** has seven eighth-note beats — felt as 3+4 (1 2 3 | 1 2 3 4) or 4+3 (1 2 3 4 | 1 2 3). It creates a perpetual gentle surprise: the bar ends one beat before your brain expects it.',
          },
          {
            type: 'callout',
            label: '5/8 — THE 3/4 CONNECTION (Hazel)',
            body: '5/8 is "a bar of 3/4 with one eighth note cut off." Count "1 & 2 & 3 &" — that\'s 3/4. Drop the final & to get 5/8 (1 & 2 & 3). That abrupt truncation at the end of each bar is the 5/8 feel. Hazel\'s rule: always learn odd time in your body first — clap it, walk it, feel it — before trying to play it.',
          },
          {
            type: 'tab',
            label: 'In the style of Delta Sleep — 7/8 feel (3+4 grouping)',
            data: makeTab([
              // 7 eighth notes: 3+4 grouping
              [null, null, null, null, null, 0],
              [null, null, null, null, null, 3],
              [null, null, null, null, null, 5],
              [null, null, null, null, 5, null],
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 7],
              [null, null, null, null, null, 5],
              // second bar
              [null, null, null, null, null, 0],
              [null, null, null, null, null, 3],
              [null, null, null, null, null, 5],
              [null, null, null, null, 5, null],
              [null, null, null, null, null, 5],
              [null, null, null, null, null, 8],
              [null, null, null, null, null, 7],
            ], 90, 'hammer-on'),
          },
          {
            type: 'gtpTab',
            file: GTP.SPY_DOLPHIN,
            trackIndex: 0,
            measureStart: 1,
            measureEnd: 12,
            label: 'Delta Sleep — Spy Dolphin (mm. 1–12): Odd time rhythmic complexity in context (150 BPM)',
          },
          {
            type: 'tip',
            body: 'Count out loud while playing. "1 2 3 4 5 6 7, 1 2 3 4 5 6 7..." When it feels natural to count without thinking, you\'re ready to stop counting and let the body feel it. Odd time should eventually feel like a groove, not arithmetic.',
          },
        ],
      },
    ],
  },
  {
    id: 'emo-songwriting',
    title: 'Emo & Math Rock Songwriting',
    subtitle: 'Architecture, dynamics, and writing with the language you\'ve built',
    stage: 'emo-math',
    difficulty: 'advanced',
    estimatedMinutes: 40,
    icon: '📝',
    description: 'You now have the harmonic vocabulary (open voicings, 7th chords, extended chords), the technical toolkit (fingerpicking, tapping, odd time), and the stylistic context (Delta Sleep, Saosin, American Football). This module is about putting it together into actual composition.',
    lessons: [
      {
        id: 'emo-song-1',
        title: 'Quiet-Loud Architecture',
        difficulty: 'advanced',
        estimatedMinutes: 15,
        practiceGoal: 'Play a 16-bar progression that starts fingerpicked and builds to full strumming by bar 12.',
        content: [
          {
            type: 'text',
            body: 'The quiet-loud dynamic is the fundamental structure of post-hardcore. But it\'s not just volume — it\'s **harmonic density and register**. Verse: single notes or sparse fingerpicking, mostly mids and highs. Chorus: full chord voicings, lower strings included, full strumming. The emotional impact of the chorus comes from the contrast, not the volume alone.',
          },
          {
            type: 'callout',
            label: 'SAOSIN\'S TEMPLATE',
            body: 'Saosin follow this architecture throughout their self-titled: sparse verse (hear Come Close) → building pre-chorus → explosive chorus → brief breakdown → final chorus with even more density. The guitar technique shifts at each stage — the chord shapes don\'t necessarily change, but the right-hand approach does completely.',
          },
          {
            type: 'gtpTab',
            file: GTP.SAOSIN_07,
            trackIndex: 0,
            measureStart: 21,
            measureEnd: 45,
            label: 'Saosin — Come Close (mm. 21–45): Full quiet→loud architecture study',
          },
          {
            type: 'tip',
            body: 'Record yourself playing a verse fingerpicking pattern and a chorus strumming pattern. Listen back. If the chorus doesn\'t feel dramatically different after the verse, widen the gap. Widen it further than feels natural. On record, dynamic contrast needs to be exaggerated to read correctly.',
          },
        ],
      },
      {
        id: 'emo-song-2',
        title: 'Borrowed Chords and Harmonic Colour',
        difficulty: 'advanced',
        estimatedMinutes: 15,
        practiceGoal: 'Identify the borrowed chord in a Delta Sleep progression and describe where it comes from.',
        content: [
          {
            type: 'text',
            body: 'Borrowed chords come from the parallel minor key (or vice versa). In the key of C major, borrowing from C minor gives you bIII (Eb major), bVI (Ab major), bVII (Bb major). These chords sound unexpected because your ear is calibrated to the major key — but they\'re not random, they\'re from a closely related key.',
          },
          {
            type: 'callout',
            label: 'DELTA SLEEP IN PRACTICE (Hazel)',
            body: 'From Math Rock Essentials: "Delta Sleep use borrowed chords masterfully — Contender, Strongthany, The Younger Years all contain borrowed chords that create the harmonic complexity their music is known for. The bVI chord (major chord a minor sixth above the root) leads effortlessly back to minor chords." This is advanced harmony that sounds intuitive when executed well.',
          },
          {
            type: 'gtpTab',
            file: GTP.THE_DETAIL,
            trackIndex: 0,
            measureStart: 17,
            measureEnd: 32,
            label: 'Delta Sleep — The Detail (mm. 17–32): Borrowed chord movement — identify the bVI',
          },
          {
            type: 'tip',
            body: 'The simplest borrowed chord to add to your writing: take any major key progression and substitute the V chord (major) with a minor v chord (borrowed from parallel minor). The effect is subtly destabilising — the resolution feels less inevitable, more surprising.',
          },
        ],
      },
      {
        id: 'emo-song-3',
        title: 'Writing Your First Math/Emo Piece',
        difficulty: 'advanced',
        estimatedMinutes: 10,
        practiceGoal: 'Compose and memorise a 4-bar fingerpicked progression using at least one extended voicing and one sus2 chord.',
        content: [
          {
            type: 'text',
            body: 'You have everything: open voicings, stepwise bass movement, fingerpick patterns, odd-time feel, extended chords, borrowed chords, and the quiet-loud template. Use it.',
          },
          {
            type: 'callout',
            label: 'CONSTRAINTS FOR CREATIVE FREEDOM (after Hazel)',
            body: '1. Only 4 chords.\n2. At least one must be a sus2 or add9.\n3. The bass note must move by step between at least two consecutive chords.\n4. Play it fingerpicked.\n5. Record it on your phone, first take.\n\nThe first take always has something the hundredth take loses. The constraints are not limitations — they\'re the frame that makes a decision space navigable.',
          },
          {
            type: 'tip',
            body: 'Every Delta Sleep song started with someone sitting with a guitar in standard tuning, finding a voicing that resonated. The harmonic sophistication came from exploring what worked, not from applying theory to a blank page. Start with feeling. Let the chord choice follow the emotion, not the other way around.',
          },
        ],
      },
      {
        id: 'emo-song-4',
        title: 'American Football — The Sparkle Chord in Context',
        difficulty: 'advanced',
        estimatedMinutes: 0,
        practiceGoal: 'Voice the Cmaj7#11 sparkle chord cleanly and sustain it for 4 beats without any string buzz.',
        content: [
          {
            type: 'text',
            body: 'American Football are the canonical reference for the "sparkle" chord approach. Cmaj7#11 — major 7th + raised 4th + open strings — is the sound of "Never Meant." It doesn\'t resolve. It shimmers. It sits. Mike Kinsella (Cap\'n Jazz, Owen, American Football) treats these moments as compositional spaces, not chord changes to rush through.',
          },
          {
            type: 'chordGroup',
            label: 'American Football sparkle chord vocabulary',
            chords: [chords.sparkle, chords.Em11, chords.AFchord, chords.Cmaj7],
          },
          {
            type: 'callout',
            label: 'THE APPROACH',
            body: 'From Hazel\'s description of American Football\'s two-hand tap approach (relevant to standard tuning too): the chord changes are "moments" — not rhythmic events but harmonic arrivals. Play Cmaj7#11, let it breathe for 2 full seconds, then move. The space between chords is part of the composition.',
          },
          {
            type: 'tip',
            body: 'American Football use FACGCE alternate tuning for their most signature sounds — which is beyond this curriculum\'s current scope (standard tuning only). But the chord voicing philosophy and the compositional approach translate directly. The sparkle chord exists in standard tuning too. Hazel\'s guide has standard-tuning versions of the key voicings.',
          },
        ],
      },
    ],
  },
];

// ─── STAGE DEFINITIONS ─────────────────────────────────────────────────────────
export const stages: StageDefinition[] = [
  {
    id: 'foundations',
    title: 'Foundations',
    tagline: 'Know your instrument. Make your first sounds.',
    color: '#4a9eff',
    modules: foundationsModules,
  },
  {
    id: 'rhythm',
    title: 'Rhythm & CAGED',
    tagline: 'Feel the groove. Map the entire neck.',
    color: '#ff6b6b',
    prerequisites: ['foundations'],
    modules: rhythmModules,
  },
  {
    id: 'major-scale',
    title: 'The Major Scale',
    tagline: 'The blueprint behind every chord, key, and song.',
    color: '#ffd93d',
    prerequisites: ['foundations'],
    modules: majorScaleModules,
  },
  {
    id: 'pentatonic',
    title: 'Pentatonic & Lead',
    tagline: 'Five notes. The foundation of every lead line you love.',
    color: '#c8860a',
    prerequisites: ['major-scale'],
    modules: pentatonicModules,
  },
  {
    id: 'licks',
    title: 'Lick Studies',
    tagline: 'Delta Sleep and Saosin — real passages, real music.',
    color: '#6bcb77',
    prerequisites: ['pentatonic'],
    modules: licksModules,
  },
  {
    id: 'improvisation',
    title: 'Improvisation',
    tagline: 'Say something. Play yourself.',
    color: '#c77dff',
    prerequisites: ['licks'],
    modules: improvisationModules,
  },
  {
    id: 'modes',
    title: 'Modes & Colours',
    tagline: 'Dorian, Phrygian, Lydian — the full emotional spectrum.',
    color: '#38bdf8',
    prerequisites: ['major-scale'],
    modules: modesModules,
  },
  {
    id: 'emo-math',
    title: 'Math Rock & Emo',
    tagline: 'Open voicings, odd time, tapping, American Football.',
    color: '#f472b6',
    prerequisites: ['rhythm', 'modes'],
    modules: emoMathModules,
  },
];

// Flat list for backward compat
export const curriculum: Module[] = stages.flatMap(s => s.modules);
