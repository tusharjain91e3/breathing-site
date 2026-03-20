'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { playChime } from '@/lib/chime';

export type Phase = 'idle' | 'inhale' | 'hold' | 'exhale' | 'done';

export interface BreathingState {
  phase: Phase;
  secondsLeft: number;
  cycle: number;
  done: boolean;
  start: () => void;
  reset: () => void;
}

const PHASE_DURATIONS: Record<'inhale' | 'hold' | 'exhale', number> = {
  inhale: 4,
  hold: 7,
  exhale: 8,
};

const TOTAL_CYCLES = 3;

export function useBreathingCycle(): BreathingState {
  const [phase, setPhase] = useState<Phase>('idle');
  const [secondsLeft, setSecondsLeft] = useState(PHASE_DURATIONS.inhale);
  const [cycle, setCycle] = useState(1);
  const [done, setDone] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isRunningRef = useRef(false);

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    isRunningRef.current = false;
  }, []);

  const start = useCallback(() => {
    if (isRunningRef.current) return;

    // Reset state
    setDone(false);
    setCycle(1);
    setPhase('inhale');
    setSecondsLeft(PHASE_DURATIONS.inhale);
    playChime('inhale');
    isRunningRef.current = true;

    let currentPhase: 'inhale' | 'hold' | 'exhale' = 'inhale';
    let currentSeconds = PHASE_DURATIONS.inhale;
    let currentCycle = 1;

    intervalRef.current = setInterval(() => {
      currentSeconds -= 1;

      if (currentSeconds <= 0) {
        // Transition to next phase
        if (currentPhase === 'inhale') {
          currentPhase = 'hold';
          currentSeconds = PHASE_DURATIONS.hold;
          setPhase('hold');
          setSecondsLeft(PHASE_DURATIONS.hold);
          playChime('hold');
        } else if (currentPhase === 'hold') {
          currentPhase = 'exhale';
          currentSeconds = PHASE_DURATIONS.exhale;
          setPhase('exhale');
          setSecondsLeft(PHASE_DURATIONS.exhale);
          playChime('exhale');
        } else {
          // exhale done
          if (currentCycle >= TOTAL_CYCLES) {
            setPhase('done');
            setDone(true);
            stopInterval();
          } else {
            currentCycle += 1;
            currentPhase = 'inhale';
            currentSeconds = PHASE_DURATIONS.inhale;
            setCycle(currentCycle);
            setPhase('inhale');
            setSecondsLeft(PHASE_DURATIONS.inhale);
            playChime('inhale');
          }
        }
      } else {
        setSecondsLeft(currentSeconds);
      }
    }, 1000);
  }, [stopInterval]);

  const reset = useCallback(() => {
    stopInterval();
    setPhase('idle');
    setSecondsLeft(PHASE_DURATIONS.inhale);
    setCycle(1);
    setDone(false);
  }, [stopInterval]);

  useEffect(() => {
    return () => {
      stopInterval();
    };
  }, [stopInterval]);

  return { phase, secondsLeft, cycle, done, start, reset };
}
