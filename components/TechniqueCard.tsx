'use client';

import { TechniqueConfig } from '@/lib/techniques';

interface TechniqueCardProps {
  technique: TechniqueConfig;
  selected: boolean;
  onSelect: (key: string) => void;
}

// Maps accent color name to Tailwind classes.
// Using explicit strings (not template literals) so Tailwind v4 can detect them.
const ACCENT_CLASSES: Record<string, {
  border: string;
  bg: string;
  text: string;
  dot: string;
  meta: string;
}> = {
  teal: {
    border: 'border-teal-400/40',
    bg: 'bg-teal-400/[0.06]',
    text: 'text-teal-300',
    dot: 'bg-teal-400 shadow-[0_0_6px_rgba(45,212,191,0.8)]',
    meta: 'text-teal-400/60',
  },
  indigo: {
    border: 'border-indigo-400/40',
    bg: 'bg-indigo-400/[0.06]',
    text: 'text-indigo-300',
    dot: 'bg-indigo-400 shadow-[0_0_6px_rgba(99,102,241,0.8)]',
    meta: 'text-indigo-400/60',
  },
  amber: {
    border: 'border-amber-400/40',
    bg: 'bg-amber-400/[0.06]',
    text: 'text-amber-300',
    dot: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]',
    meta: 'text-amber-400/60',
  },
  pink: {
    border: 'border-pink-400/40',
    bg: 'bg-pink-400/[0.06]',
    text: 'text-pink-300',
    dot: 'bg-pink-400 shadow-[0_0_6px_rgba(244,114,182,0.8)]',
    meta: 'text-pink-400/60',
  },
};

function getTotalSeconds(technique: TechniqueConfig): number {
  const cycleSeconds = technique.phases.reduce((sum, p) => sum + p.duration, 0);
  return cycleSeconds * technique.cycles;
}

export default function TechniqueCard({ technique, selected, onSelect }: TechniqueCardProps) {
  const accent = ACCENT_CLASSES[technique.accentColor] ?? ACCENT_CLASSES.teal;
  const totalSeconds = getTotalSeconds(technique);

  const baseClasses = 'flex-shrink-0 w-40 text-left rounded-2xl border p-4 transition-all duration-300 cursor-pointer';
  const selectedClasses = selected
    ? [accent.border, accent.bg].join(' ')
    : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]';

  return (
    <button
      onClick={() => onSelect(technique.key)}
      className={[baseClasses, selectedClasses].join(' ')}
      aria-pressed={selected}
    >
      {/* Selected indicator dot */}
      <div className="flex justify-between items-start mb-3">
        <span
          className={`font-mono text-lg font-light ${accent.text}`}
          style={{ fontFamily: 'var(--font-jetbrains)' }}
        >
          {technique.pattern}
        </span>
        {selected && (
          <span className={`w-2 h-2 rounded-full mt-1 flex-shrink-0 ${accent.dot}`} />
        )}
      </div>

      <p className="text-sm font-medium text-white/90 mb-1">{technique.name}</p>
      <p className="text-xs text-slate-500 leading-relaxed mb-3">{technique.tagline}</p>

      <p className={`text-xs font-mono ${accent.meta}`}>
        ~{totalSeconds}s · {technique.cycles} cycles
      </p>
    </button>
  );
}
