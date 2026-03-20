'use client';

import { BreathingPhase } from '@/hooks/useBreathingCycle';

interface PhaseLabelProps {
  phase: BreathingPhase;
  secondsLeft: number;
}

const PHASE_INFO: Record<BreathingPhase, { label: string; instruction: string; color: string }> = {
  idle: {
    label: '',
    instruction: 'Press start when you\'re ready',
    color: 'text-slate-400',
  },
  inhale: {
    label: 'INHALE',
    instruction: 'slowly through your nose',
    color: 'text-teal-300',
  },
  hold: {
    label: 'HOLD',
    instruction: 'hold still',
    color: 'text-indigo-300',
  },
  exhale: {
    label: 'EXHALE',
    instruction: 'slowly through your mouth',
    color: 'text-teal-400',
  },
  done: {
    label: 'COMPLETE',
    instruction: 'take a moment',
    color: 'text-amber-300',
  },
};

export default function PhaseLabel({ phase, secondsLeft }: PhaseLabelProps) {
  const info = PHASE_INFO[phase];
  const showTimer = phase !== 'idle' && phase !== 'done';

  return (
    <div className="flex flex-col items-center gap-2 text-center">
      {info.label && (
        <p
          className={`
            text-xs font-mono tracking-[0.35em] uppercase font-semibold
            transition-colors duration-1000
            ${info.color}
          `}
        >
          {info.label}
        </p>
      )}

      {showTimer && (
        <div className={`text-6xl md:text-7xl font-mono tabular-nums font-light ${info.color} transition-colors duration-1000`}>
          {secondsLeft}
        </div>
      )}

      <p className="text-sm text-slate-400 font-light tracking-wide mt-1">
        {info.instruction}
      </p>
    </div>
  );
}
