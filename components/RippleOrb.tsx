'use client';

import { useRef, useEffect } from 'react';
import type { BreathingPhase } from '@/hooks/useBreathingCycle';

interface RippleOrbProps {
  phase: BreathingPhase;
}

// Phase → target orb scale (relative to canvas center radius)
const PHASE_SCALE: Record<BreathingPhase, number> = {
  idle:   0.55,
  inhale: 0.85,
  hold:   0.85,
  exhale: 0.55,
  done:   0.70,
};

// Phase → orb color [r, g, b]
const PHASE_COLOR: Record<BreathingPhase, [number, number, number]> = {
  idle:   [45,  212, 191],  // teal
  inhale: [45,  212, 191],  // teal
  hold:   [99,  102, 241],  // indigo
  exhale: [45,  212, 191],  // teal
  done:   [251, 191, 36],   // amber
};

interface Ripple {
  radius: number;
  maxRadius: number;
  opacity: number;
  color: [number, number, number];
}

export default function RippleOrb({ phase }: RippleOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const prevPhaseRef = useRef<BreathingPhase>(phase);
  const currentScaleRef = useRef(PHASE_SCALE[phase]);
  const ripplesRef = useRef<Ripple[]>([]);
  const reducedMotion = useRef(
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Store latest phase in a ref so the draw loop can access it without restart
  const phaseRef = useRef<BreathingPhase>(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Draw loop — runs once on mount, reads phase from ref
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width; // canvas is square
    const cx = size / 2;
    const cy = size / 2;
    const maxOrbRadius = cx * 0.9;

    function lerp(a: number, b: number, t: number) {
      return a + (b - a) * t;
    }

    function draw(canvasCtx: CanvasRenderingContext2D) {
      const currentPhase = phaseRef.current;
      const targetScale = PHASE_SCALE[currentPhase];
      const color = PHASE_COLOR[currentPhase];

      canvasCtx.clearRect(0, 0, size, size);

      if (!reducedMotion.current) {
        currentScaleRef.current = lerp(currentScaleRef.current, targetScale, 0.04);
      } else {
        currentScaleRef.current = targetScale;
      }

      const orbRadius = maxOrbRadius * currentScaleRef.current;

      // Draw ripple rings
      if (!reducedMotion.current) {
        ripplesRef.current = ripplesRef.current.filter(r => r.opacity > 0.01);
        for (const ripple of ripplesRef.current) {
          ripple.radius += (ripple.maxRadius - ripple.radius) * 0.04;
          ripple.opacity *= 0.96;

          canvasCtx.beginPath();
          canvasCtx.arc(cx, cy, ripple.radius, 0, Math.PI * 2);
          canvasCtx.strokeStyle = `rgba(${ripple.color[0]}, ${ripple.color[1]}, ${ripple.color[2]}, ${ripple.opacity})`;
          canvasCtx.lineWidth = 1.5;
          canvasCtx.stroke();
        }
      }

      // Ambient outer glow
      const glowGradient = canvasCtx.createRadialGradient(cx, cy, orbRadius * 0.8, cx, cy, orbRadius * 2.2);
      glowGradient.addColorStop(0, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0.12)`);
      glowGradient.addColorStop(1, 'rgba(0,0,0,0)');
      canvasCtx.beginPath();
      canvasCtx.arc(cx, cy, orbRadius * 2.2, 0, Math.PI * 2);
      canvasCtx.fillStyle = glowGradient;
      canvasCtx.fill();

      // Core orb gradient
      const orbGradient = canvasCtx.createRadialGradient(
        cx - orbRadius * 0.25, cy - orbRadius * 0.25, orbRadius * 0.05,
        cx, cy, orbRadius
      );
      orbGradient.addColorStop(0, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0.45)`);
      orbGradient.addColorStop(0.5, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0.18)`);
      orbGradient.addColorStop(1, `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0.04)`);
      canvasCtx.beginPath();
      canvasCtx.arc(cx, cy, orbRadius, 0, Math.PI * 2);
      canvasCtx.fillStyle = orbGradient;
      canvasCtx.fill();

      // Orb border ring
      canvasCtx.beginPath();
      canvasCtx.arc(cx, cy, orbRadius, 0, Math.PI * 2);
      canvasCtx.strokeStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, 0.25)`;
      canvasCtx.lineWidth = 1;
      canvasCtx.stroke();

      animFrameRef.current = requestAnimationFrame(() => draw(canvasCtx));
    }

    animFrameRef.current = requestAnimationFrame(() => draw(ctx));

    return () => {
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Spawn ripple on phase transition
  useEffect(() => {
    if (phase === prevPhaseRef.current) return;
    prevPhaseRef.current = phase;

    if (reducedMotion.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = canvas.width;

    if (ripplesRef.current.length >= 3) {
      ripplesRef.current.shift();
    }

    ripplesRef.current.push({
      radius: (size / 2) * PHASE_SCALE[phase] * 0.9,
      maxRadius: (size / 2) * 1.6,
      opacity: 0.5,
      color: PHASE_COLOR[phase],
    });
  }, [phase]);

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={320}
      className="w-64 h-64 md:w-80 md:h-80"
      aria-hidden="true"
    />
  );
}
