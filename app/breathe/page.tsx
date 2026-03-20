'use client';

import Link from 'next/link';
import { useCallback, useRef, useState, useEffect } from 'react';
import { useBreathingCycle } from '@/hooks/useBreathingCycle';
import { recordSession } from '@/lib/streak';
import BreathingOrb from '@/components/BreathingOrb';
import PhaseLabel from '@/components/PhaseLabel';
import CycleIndicator from '@/components/CycleIndicator';
import { initAudio } from '@/lib/chime';

export default function BreathePage() {
  const { phase, secondsLeft, cycle, done, start, reset } = useBreathingCycle();

  const handleStart = useCallback(() => {
    initAudio(); // Satisfy browser autoplay policy on user gesture
    start();
  }, [start]);

  const handleRepeat = useCallback(() => {
    reset();
  }, [reset]);

  const [streak, setStreak] = useState(0);
  const sessionRecordedRef = useRef(false);

  useEffect(() => {
    if (done && !sessionRecordedRef.current) {
      sessionRecordedRef.current = true;
      setStreak(recordSession());
    }
  }, [done]);

  if (done) {
    return <CompletionScreen onRepeat={handleRepeat} streak={streak} />;
  }

  return (
    <main className="relative flex-1 flex flex-col items-center justify-center min-h-screen px-6 z-10">
      {/* Ambient glow behind orb */}
      <div
        className={`
          absolute inset-0 flex items-center justify-center pointer-events-none
          transition-opacity duration-[3000ms]
          ${phase === 'inhale' ? 'opacity-100' : phase === 'hold' ? 'opacity-60' : 'opacity-20'}
        `}
      >
        <div className="w-[500px] h-[500px] rounded-full bg-teal-500/5 blur-[100px]" />
      </div>

      {/* Back link */}
      <div className="absolute top-6 left-6">
        <Link
          href="/"
          className="text-slate-500 hover:text-slate-300 text-sm font-mono tracking-wide transition-colors duration-200 flex items-center gap-2"
        >
          <span aria-hidden="true">←</span>
          back
        </Link>
      </div>

      <div className="flex flex-col items-center gap-10 w-full">

        {/* Cycle indicator — top */}
        <div className="flex flex-col items-center gap-2">
          {phase !== 'idle' && (
            <CycleIndicator cycle={cycle} phase={phase} />
          )}
        </div>

        {/* Orb + phase label stacked */}
        <div className="flex flex-col items-center gap-8">
          <BreathingOrb phase={phase} />

          <PhaseLabel phase={phase} secondsLeft={secondsLeft} />
        </div>

        {/* Start / status button */}
        {phase === 'idle' && (
          <button
            onClick={handleStart}
            className="
              group relative
              inline-flex items-center justify-center gap-3
              px-8 py-4 rounded-2xl
              bg-teal-400/10 hover:bg-teal-400/20
              border border-teal-400/30 hover:border-teal-400/60
              text-teal-200 hover:text-teal-100
              text-base font-light tracking-wide
              transition-all duration-300
              shadow-[0_0_30px_rgba(45,212,191,0.08)] hover:shadow-[0_0_40px_rgba(45,212,191,0.2)]
            "
          >
            <span
              className="w-2 h-2 rounded-full bg-teal-400 transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_8px_rgba(45,212,191,0.8)]"
              aria-hidden="true"
            />
            Begin Session
          </button>
        )}

        {/* Subtle instruction when running */}
        {phase !== 'idle' && (
          <p className="text-slate-600 text-xs font-mono tracking-widest uppercase">
            Cycle {cycle} of 3
          </p>
        )}

      </div>
    </main>
  );
}

function CompletionScreen({ onRepeat, streak }: { onRepeat: () => void; streak: number }) {
  return (
    <main className="relative flex-1 flex flex-col items-center justify-center min-h-screen px-6 z-10">
      {/* Warm ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[80px]" />
      </div>

      {/* Back link */}
      <div className="absolute top-6 left-6">
        <Link
          href="/"
          className="text-slate-500 hover:text-slate-300 text-sm font-mono tracking-wide transition-colors duration-200 flex items-center gap-2"
        >
          <span aria-hidden="true">←</span>
          back
        </Link>
      </div>

      <div className="flex flex-col items-center gap-10 text-center animate-fade-in-up max-w-sm">

        {/* Done orb */}
        <div className="w-24 h-24 rounded-full border border-amber-400/30 bg-amber-400/5 shadow-[0_0_60px_15px_rgba(251,191,36,0.12)] flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-amber-400/10 shadow-[0_0_20px_5px_rgba(251,191,36,0.2)]" />
        </div>

        <div className="flex flex-col gap-3">
          <h2
            className="text-4xl md:text-5xl font-light text-amber-200"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Well done.
          </h2>
          <p className="text-slate-400 text-lg font-light leading-relaxed">
            Take a moment. Notice how you feel.
          </p>
          <p className="text-amber-400/70 text-sm font-mono">
            Day {streak} streak
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <button
            onClick={onRepeat}
            className="
              w-full sm:w-auto
              inline-flex items-center justify-center gap-3
              px-8 py-3.5 rounded-xl
              bg-teal-400/10 hover:bg-teal-400/20
              border border-teal-400/20 hover:border-teal-400/40
              text-teal-300 hover:text-teal-200
              text-sm font-light tracking-wide
              transition-all duration-300
            "
          >
            Go again
          </button>

          <Link
            href="/"
            className="
              w-full sm:w-auto
              inline-flex items-center justify-center gap-3
              px-8 py-3.5 rounded-xl
              border border-white/[0.08] hover:border-white/20
              text-slate-400 hover:text-slate-200
              text-sm font-light tracking-wide
              transition-all duration-300
            "
          >
            Return home
          </Link>
        </div>

      </div>
    </main>
  );
}
