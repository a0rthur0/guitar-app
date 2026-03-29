import React from 'react';
import { ChordData } from '../types';

interface ChordDiagramProps {
  chord: ChordData;
}

// ─── Layout constants ─────────────────────────────────────────────────────────
const STRING_COUNT = 6;
const FRETS_SHOWN = 5;
const CELL_W = 30;
const CELL_H = 28;
const NUT_W = 6;
const LEFT_PAD = 28;  // space for open/mute markers
const RIGHT_PAD = 8;
const TOP_PAD = 36;   // space for chord name + fret offset label
const BOTTOM_PAD = 20; // space for finger labels

const SVG_W = LEFT_PAD + STRING_COUNT * CELL_W + RIGHT_PAD;
const SVG_H = TOP_PAD + FRETS_SHOWN * CELL_H + BOTTOM_PAD;

// String spacing: leftmost = low E (index 0)
function stringX(si: number): number {
  return LEFT_PAD + si * CELL_W + CELL_W / 2;
}

// Fret center Y
function fretY(fi: number): number {
  return TOP_PAD + fi * CELL_H + CELL_H / 2;
}

const ChordDiagram: React.FC<ChordDiagramProps> = ({ chord }) => {
  const { name, frets, fingers, baseFret = 1, barreStartString, barreEndString } = chord;

  // Normalize: if baseFret > 1 shift all fret values
  const hasFretOffset = baseFret > 1;

  // Determine barre rows: sorted ascending
  const hasBarre = barreStartString !== undefined && barreEndString !== undefined;
  const barreStrings = hasBarre
    ? Array.from({ length: barreEndString! - barreStartString! + 1 }, (_, i) => i + barreStartString!)
    : [];

  // Find the barre fret value
  let barreFret = 0;
  if (hasBarre) {
    // The barre fret is the common fret value shared by barre strings
    for (const si of barreStrings) {
      if (frets[si] > 0) { barreFret = frets[si]; break; }
    }
  }

  return (
    <div className="chord-diagram-wrap">
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        width={SVG_W}
        height={SVG_H}
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: 'block' }}
      >
        {/* Chord name */}
        <text
          x={SVG_W / 2} y={14}
          textAnchor="middle"
          fontSize={13}
          fontWeight="700"
          fill="#e8e8e8"
          fontFamily="'Rajdhani', sans-serif"
          letterSpacing={0.5}
        >
          {name}
        </text>

        {/* Fret offset label */}
        {hasFretOffset && (
          <text
            x={SVG_W - RIGHT_PAD - 2} y={TOP_PAD + CELL_H / 2 + 4}
            textAnchor="start"
            fontSize={9}
            fill="#c8860a"
            fontFamily="'JetBrains Mono', monospace"
          >
            {baseFret}fr
          </text>
        )}

        {/* Nut (only when baseFret === 1) */}
        {!hasFretOffset && (
          <rect
            x={LEFT_PAD} y={TOP_PAD - NUT_W / 2}
            width={STRING_COUNT * CELL_W} height={NUT_W}
            rx={2} fill="#c8860a"
          />
        )}

        {/* Fret lines */}
        {Array.from({ length: FRETS_SHOWN + 1 }, (_, fi) => {
          const y = TOP_PAD + fi * CELL_H;
          return (
            <line
              key={`fret-${fi}`}
              x1={LEFT_PAD} y1={y}
              x2={LEFT_PAD + STRING_COUNT * CELL_W} y2={y}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth={fi === 0 && hasFretOffset ? 1 : 1}
            />
          );
        })}

        {/* String lines */}
        {Array.from({ length: STRING_COUNT }, (_, si) => {
          const x = stringX(si);
          return (
            <line
              key={`str-${si}`}
              x1={x} y1={TOP_PAD}
              x2={x} y2={TOP_PAD + FRETS_SHOWN * CELL_H}
              stroke={`rgba(200,190,150,${0.35 + (STRING_COUNT - si) * 0.06})`}
              strokeWidth={1 + (STRING_COUNT - si) * 0.15}
            />
          );
        })}

        {/* Open / mute indicators above nut */}
        {frets.map((fretVal, si) => {
          const x = stringX(si);
          const y = TOP_PAD - 10;
          if (fretVal === -1) {
            // Mute X
            return (
              <g key={`mute-${si}`}>
                <line x1={x - 5} y1={y - 5} x2={x + 5} y2={y + 5} stroke="#666" strokeWidth={1.5} strokeLinecap="round" />
                <line x1={x + 5} y1={y - 5} x2={x - 5} y2={y + 5} stroke="#666" strokeWidth={1.5} strokeLinecap="round" />
              </g>
            );
          }
          if (fretVal === 0) {
            return (
              <circle key={`open-${si}`} cx={x} cy={y} r={5} fill="none" stroke="rgba(200,200,200,0.6)" strokeWidth={1.5} />
            );
          }
          return null;
        })}

        {/* Barre bar */}
        {hasBarre && barreFret > 0 && (
          <rect
            x={stringX(barreStartString!) - 10}
            y={fretY(barreFret - 1) - 9}
            width={stringX(barreEndString!) - stringX(barreStartString!) + 20}
            height={18}
            rx={9}
            fill="#c8860a"
            opacity={0.92}
          />
        )}

        {/* Finger dots */}
        {frets.map((fretVal, si) => {
          if (fretVal <= 0) return null;
          // If this string is part of barre, skip drawing individual dot (barre covers it)
          if (hasBarre && barreStrings.includes(si) && fretVal === barreFret) return null;

          const x = stringX(si);
          const y = fretY(fretVal - 1);
          const fingerNum = fingers[si];

          return (
            <g key={`dot-${si}`}>
              <circle cx={x} cy={y} r={10} fill="#c8860a" />
              {fingerNum > 0 && (
                <text
                  x={x} y={y + 4}
                  textAnchor="middle"
                  fontSize={9}
                  fontWeight="700"
                  fill="#000"
                  fontFamily="'JetBrains Mono', monospace"
                >
                  {fingerNum}
                </text>
              )}
            </g>
          );
        })}

        {/* Barre finger number */}
        {hasBarre && barreFret > 0 && (
          <text
            x={stringX(barreStartString!) - 14}
            y={fretY(barreFret - 1) + 4}
            textAnchor="middle"
            fontSize={9}
            fontWeight="700"
            fill="#000"
            fontFamily="'JetBrains Mono', monospace"
          >
            1
          </text>
        )}
      </svg>
    </div>
  );
};

export default ChordDiagram;
