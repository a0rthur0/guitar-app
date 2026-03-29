# GuitarPath - Guitar Study Curriculum

A comprehensive guitar learning application with interactive curriculum, tablature displays, chord diagrams, and fretboard visualization.

## Features

- Complete guitar curriculum covering fundamentals to intermediate skills
- Interactive curriculum navigation with progress tracking
- Tablature display components for guitar tabs
- Chord diagram visualization 
- Fretboard visualization with scale and note positioning
- Progress tracking with localStorage persistence
- Responsive design with modern UI

## Curriculum Structure

The app includes comprehensive instruction covering:

1. **Fretboard Basics** - Understanding the guitar neck and note positions
2. **Major Scale** - Learning the major scale pattern across the neck
3. **Minor Pentatonic** - Mastering the minor pentatonic scale
4. **Natural Minor** - Exploring the natural minor scale pattern
5. **Barre Chords E** - Mastering barre chords for the E shape
6. **Barre Chords A** - Mastering barre chords for the A shape  
7. **Minor Barre E** - Minor barre chords using E shape
8. **Minor Barre A** - Minor barre chords using A shape

Each module includes:
- Theory explanations
- Tablature displays
- Practical exercises
- Chord diagrams
- Fretboard visualizations

## Technology Stack

- React (TypeScript)
- Webpack for bundling
- CSS modules for styling
- localStorage for progress tracking

## File Structure

```
src/
├── components/          # React UI components
│   ├── App.tsx        # Main application
│   ├── CurriculumOverview.tsx
│   ├── ModuleView.tsx
│   ├── Sidebar.tsx
│   ├── TabDisplay.tsx
│   ├── ChordDiagram.tsx
│   ├── FretboardVisualiser.tsx
├── hooks/
│   └── useProgress.ts   # Progress tracking hook
├── data/
│   └── curriculumData.ts # Curriculum content
├── styles/
│   └── index.css      # Global styles
├── index.tsx          # Entry point
└── types.ts           # TypeScript types
```

## Build and Run

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Run development server
npm run dev
```

## Usage

1. The app starts with a curriculum overview showing all modules
2. Users can navigate to individual modules to learn concepts
3. Progress is tracked automatically in localStorage
4. All materials include interactive components for learning