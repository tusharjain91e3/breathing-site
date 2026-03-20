'use client';

import { BreathingPhase } from '@/hooks/useBreathingCycle';

interface BreathingOrbProps {
  phase: BreathingPhase;
}

const ORB_STATES: Record<BreathingPhase, { scale: string; glow: string; label: string }> = {
  idle: {
    scale: 'scale-75',
    glow: 'shadow-[0_0_40px_8px_rgba(45,212,191,0.15)]',
    label: '',
  },
  inhale: {
    scale: 'scale-110',
    glow: 'shadow-[0_0_80px_20px_rgba(45,212,191,0.45),0_0_160px_40px_rgba(45,212,191,0.15)]',
    label: 'orb-inhale',
  },
  hold: {
    scale: 'scale-110',
    glow: 'shadow-[0_0_80px_20px_rgba(99,102,241,0.45),0_0_160px_40px_rgba(99,102,241,0.15)]',
    label: 'orb-hold',
  },
  exhale: {
    scale: 'scale-75',
    glow: 'shadow-[0_0_40px_8px_rgba(45,212,191,0.2),0_0_80px_20px_rgba(45,212,191,0.08)]',
    label: 'orb-exhale',
  },
  done: {
    scale: 'scale-90',
    glow: 'shadow-[0_0_60px_15px_rgba(251,191,36,0.3),0_0_120px_30px_rgba(251,191,36,0.1)]',
    label: '',
  },
};

export default function BreathingOrb({ phase }: BreathingOrbProps) {
  const state = ORB_STATES[phase];

  return (
    <div className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80">
      {/* Outer ambient ring */}
      <div
        className={`
          absolute inset-0 rounded-full transition-all duration-[4000ms] ease-in-out
          motion-reduce:transition-none
          ${phase === 'inhale' ? 'opacity-100 scale-125' : phase === 'hold' ? 'opacity-80 scale-125' : 'opacity-30 scale-100'}
          bg-gradient-to-br from-teal-400/10 to-indigo-500/5
          blur-xl
        `}
      />

      {/* Main orb */}
      <div
        className={`
          relative w-48 h-48 md:w-56 md:h-56 rounded-full
          transition-all ease-in-out
          motion-reduce:transition-none
          ${state.scale}
          ${state.glow}
          ${phase === 'inhale' ? 'duration-[4000ms]' : phase === 'hold' ? 'duration-[7000ms]' : phase === 'exhale' ? 'duration-[8000ms]' : 'duration-[1000ms]'}
          bg-gradient-to-br from-teal-400/30 via-teal-500/20 to-indigo-500/30
          border border-teal-400/20
          backdrop-blur-sm
        `}
      >
        {/* Inner shimmer */}
        <div
          className={`
            absolute inset-4 rounded-full
            bg-gradient-to-tl from-white/5 via-teal-300/10 to-transparent
            ${phase === 'inhale' ? 'animate-pulse' : ''}
            motion-reduce:animate-none
          `}
        />

        {/* Core glow */}
        <div
          className={`
            absolute inset-8 rounded-full
            transition-opacity duration-[2000ms] ease-in-out
            motion-reduce:transition-none
            ${phase === 'hold' ? 'opacity-100' : 'opacity-40'}
            bg-gradient-to-br from-teal-300/20 to-indigo-400/20
            blur-sm
          `}
        />
      </div>
    </div>
  );
}
