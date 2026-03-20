// lib/techniques.ts
// Central config for all breathing techniques.
// Each technique defines its phase sequence, durations, and display metadata.
// The hook and UI both consume TechniqueConfig — this is the single source of truth.

export type ActivePhase = 'inhale' | 'hold' | 'exhale';

export interface PhaseConfig {
  phase: ActivePhase;
  duration: number; // seconds
}

export interface TechniqueConfig {
  key: string;
  name: string;
  tagline: string;
  pattern: string;        // display string e.g. "4·7·8"
  phases: PhaseConfig[];  // one full cycle (may omit 'hold' for some techniques)
  cycles: number;
  accentColor: string;    // tailwind color name e.g. "teal", "indigo", "amber", "pink"
  description: string;
}

export const TECHNIQUES: Record<string, TechniqueConfig> = {
  '478': {
    key: '478',
    name: 'Calm & Reset',
    tagline: 'Activates the parasympathetic nervous system',
    pattern: '4·7·8',
    phases: [
      { phase: 'inhale', duration: 4 },
      { phase: 'hold',   duration: 7 },
      { phase: 'exhale', duration: 8 },
    ],
    cycles: 3,
    accentColor: 'teal',
    description: 'The classic 4-7-8 technique for stress and anxiety relief.',
  },
  'box': {
    key: 'box',
    name: 'Box Breathing',
    tagline: 'Balance focus and calm',
    pattern: '4·4·4·4',
    phases: [
      { phase: 'inhale', duration: 4 },
      { phase: 'hold',   duration: 4 },
      { phase: 'exhale', duration: 4 },
      { phase: 'hold',   duration: 4 },
    ],
    cycles: 4,
    accentColor: 'indigo',
    description: 'Used by Navy SEALs to stay calm under pressure.',
  },
  'coherence': {
    key: 'coherence',
    name: 'Coherence',
    tagline: 'Heart rate variability training',
    pattern: '5·5',
    phases: [
      { phase: 'inhale', duration: 5 },
      { phase: 'exhale', duration: 5 },
    ],
    cycles: 5,
    accentColor: 'amber',
    description: 'Equal inhale and exhale for heart coherence.',
  },
  'sleep': {
    key: 'sleep',
    name: 'Sleep Prep',
    tagline: 'Progressive exhale for deep rest',
    pattern: '2·4·6',
    phases: [
      { phase: 'inhale', duration: 2 },
      { phase: 'hold',   duration: 4 },
      { phase: 'exhale', duration: 6 },
    ],
    cycles: 4,
    accentColor: 'pink',
    description: 'Lengthening exhale signals the body to rest.',
  },
};

export const DEFAULT_TECHNIQUE: TechniqueConfig = TECHNIQUES['478'];
