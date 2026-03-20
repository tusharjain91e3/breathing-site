// Generates soft piano-like chime tones using two layered sine oscillators:
// - Fundamental frequency (full volume)
// - Perfect fifth harmonic at 1.5× frequency (half volume, adds warmth)
// Both oscillators use an ADSR-style envelope for a natural attack and slow decay.
// initAudio() and playChime() signatures are unchanged from the original.

type Phase = 'inhale' | 'hold' | 'exhale';

const PHASE_FREQUENCIES: Record<Phase, number> = {
  inhale: 440,   // A4
  hold:   528,   // C5 (approx)
  exhale: 396,   // G4 (approx)
};

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  try {
    if (!audioContext || audioContext.state === 'closed') {
      audioContext = new AudioContext();
    }
    return audioContext;
  } catch {
    return null;
  }
}

export function initAudio(): void {
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  } catch {
    // silently fail
  }
}

function playTone(ctx: AudioContext, frequency: number, gain: number, now: number): void {
  const duration = 2.0;
  const attack  = 0.01;
  const release = 0.5;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, now);
  // Slight downward drift for calm feel
  osc.frequency.exponentialRampToValueAtTime(frequency * 0.98, now + duration);

  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(gain, now + attack);
  gainNode.gain.setValueAtTime(gain, now + duration - release);
  gainNode.gain.linearRampToValueAtTime(0, now + duration);

  osc.start(now);
  osc.stop(now + duration);
}

export function playChime(phase: Phase): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const frequency = PHASE_FREQUENCIES[phase];
    const now = ctx.currentTime;

    // Fundamental — full presence
    playTone(ctx, frequency, 0.10, now);
    // Perfect fifth harmonic — adds warmth, quieter
    playTone(ctx, frequency * 1.5, 0.05, now);
  } catch {
    // silently fail if browser blocks audio
  }
}
