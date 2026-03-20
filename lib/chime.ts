type Phase = 'inhale' | 'hold' | 'exhale';

const PHASE_FREQUENCIES: Record<Phase, number> = {
  inhale: 440,
  hold: 528,
  exhale: 396,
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
  // Call on user gesture to satisfy browser autoplay policy
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  } catch {
    // silently fail
  }
}

export function playChime(phase: Phase): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const frequency = PHASE_FREQUENCIES[phase];
    const now = ctx.currentTime;
    const duration = 1.2;
    const fadeIn = 0.2;
    const fadeOut = 0.2;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, now);
    // Slight downward pitch drift for calm feel
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.98, now + duration);

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.12, now + fadeIn);
    gainNode.gain.setValueAtTime(0.12, now + duration - fadeOut);
    gainNode.gain.linearRampToValueAtTime(0, now + duration);

    oscillator.start(now);
    oscillator.stop(now + duration);
  } catch {
    // silently fail if browser blocks audio
  }
}
