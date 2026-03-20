'use client';

import { BreathingPhase } from '@/hooks/useBreathingCycle';

interface CycleIndicatorProps {
  cycle: number;
  phase: BreathingPhase;
  totalCycles?: number;
}

export default function CycleIndicator({ cycle, phase, totalCycles = 3 }: CycleIndicatorProps) {
  return (
    <div className="flex items-center gap-3" aria-label={`Cycle ${cycle} of ${totalCycles}`}>
      {Array.from({ length: totalCycles }, (_, i) => {
        const cycleNum = i + 1;
        const isCompleted = cycleNum < cycle || phase === 'done';
        const isCurrent = cycleNum === cycle && phase !== 'done' && phase !== 'idle';

        return (
          <div
            key={i}
            className={`
              w-2 h-2 rounded-full transition-all duration-700
              ${isCompleted
                ? 'bg-teal-400 scale-110'
                : isCurrent
                  ? 'bg-teal-400/60 scale-125 shadow-[0_0_8px_2px_rgba(45,212,191,0.5)]'
                  : 'bg-slate-600'
              }
            `}
            aria-label={`Cycle ${cycleNum}${isCompleted ? ' (completed)' : isCurrent ? ' (current)' : ''}`}
          />
        );
      })}

      <span className="text-xs text-slate-500 font-mono ml-1">
        {phase === 'done' ? '3/3' : phase !== 'idle' ? `${cycle}/3` : ''}
      </span>
    </div>
  );
}
