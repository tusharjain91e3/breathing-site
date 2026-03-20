'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { playChime } from '@/lib/chime';
import { TechniqueConfig, DEFAULT_TECHNIQUE } from '@/lib/techniques';

// BreathingPhase includes idle/done in addition to the active phases.
// Exported so RippleOrb can import it without depending on lib/techniques.ts.
export type BreathingPhase = 'idle' | 'inhale' | 'hold' | 'exhale' | 'done';

export interface BreathingState {
  phase: BreathingPhase;
  secondsLeft: number;
  cycle: number;
  done: boolean;
  start: () => void;
  reset: () => void;
}

export function useBreathingCycle(
  technique: TechniqueConfig = DEFAULT_TECHNIQUE
): BreathingState {
  const [phase, setPhase] = useState<BreathingPhase>('idle');
  const [secondsLeft, setSecondsLeft] = useState(technique.phases[0].duration);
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

    const firstPhase = technique.phases[0];

    setDone(false);
    setCycle(1);
    setPhase(firstPhase.phase);
    setSecondsLeft(firstPhase.duration);
    playChime(firstPhase.phase);
    isRunningRef.current = true;

    // Local closure variables — intentionally NOT refs or state.
    // setInterval captures the outer scope; mutating these locals avoids stale closures.
    let currentPhaseIndex = 0;
    let currentSeconds = firstPhase.duration;
    let currentCycle = 1;

    intervalRef.current = setInterval(() => {
      currentSeconds -= 1;

      if (currentSeconds <= 0) {
        const isLastPhaseOfCycle = currentPhaseIndex === technique.phases.length - 1;

        if (isLastPhaseOfCycle) {
          // Completed one full cycle
          if (currentCycle >= technique.cycles) {
            // All cycles done
            setPhase('done');
            setDone(true);
            stopInterval();
          } else {
            // Start next cycle from the beginning
            currentCycle += 1;
            currentPhaseIndex = 0;
            currentSeconds = technique.phases[0].duration;
            setCycle(currentCycle);
            setPhase(technique.phases[0].phase);
            setSecondsLeft(technique.phases[0].duration);
            playChime(technique.phases[0].phase);
          }
        } else {
          // Advance to next phase within the cycle
          currentPhaseIndex += 1;
          const nextPhase = technique.phases[currentPhaseIndex];
          currentSeconds = nextPhase.duration;
          setPhase(nextPhase.phase);
          setSecondsLeft(nextPhase.duration);
          playChime(nextPhase.phase);
        }
      } else {
        setSecondsLeft(currentSeconds);
      }
    }, 1000);
  }, [technique, stopInterval]);

  const reset = useCallback(() => {
    stopInterval();
    setPhase('idle');
    setSecondsLeft(technique.phases[0].duration);
    setCycle(1);
    setDone(false);
  }, [technique, stopInterval]);

  useEffect(() => {
    return () => {
      stopInterval();
    };
  }, [stopInterval]);

  return { phase, secondsLeft, cycle, done, start, reset };
}
