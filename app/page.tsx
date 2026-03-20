'use client'; // needed for useState

import { useState } from 'react';
import Link from 'next/link';
import TechniqueCard from '@/components/TechniqueCard';
import { TECHNIQUES, DEFAULT_TECHNIQUE } from '@/lib/techniques';

export default function Home() {
  const [selectedKey, setSelectedKey] = useState(DEFAULT_TECHNIQUE.key);
  const selected = TECHNIQUES[selectedKey] ?? DEFAULT_TECHNIQUE;

  return (
    <main className="relative flex-1 flex flex-col items-center justify-center min-h-screen px-6 py-16 z-10">
      {/* Ambient gradient top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-teal-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="w-full max-w-xl flex flex-col items-center text-center gap-10">

        {/* Badge */}
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-400/20 bg-teal-400/5 text-teal-300 text-xs font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-glow-pulse" />
            Breathing Exercises
          </span>
        </div>

        {/* Headline */}
        <div className="animate-fade-in-up-delay-1 flex flex-col gap-4">
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Calm your mind
            <br />
            <span className="italic text-teal-300">in under 5 minutes.</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-light max-w-sm mx-auto">
            Stress and anxiety live in shallow breathing. Choose a technique and reset your nervous system — right now.
          </p>
        </div>

        {/* Technique picker */}
        <div className="animate-fade-in-up-delay-2 w-full flex flex-col gap-4">
          <p className="text-xs font-mono text-slate-500 tracking-widest uppercase">
            Choose a technique
          </p>

          {/* Horizontal scroll row */}
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2 snap-x snap-mandatory">
            {Object.values(TECHNIQUES).map((t) => (
              <div key={t.key} className="snap-start">
                <TechniqueCard
                  technique={t}
                  selected={selectedKey === t.key}
                  onSelect={setSelectedKey}
                />
              </div>
            ))}
          </div>

          {/* Selected technique detail */}
          <p className="text-sm text-slate-500 font-light text-center">
            {selected.description}
          </p>
        </div>

        {/* CTA */}
        <div className="animate-fade-in-up-delay-3 flex flex-col items-center gap-4 w-full">
          <Link
            href={`/breathe?t=${selectedKey}`}
            className="
              group relative w-full max-w-xs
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
            Start Breathing
          </Link>

          <p className="text-slate-600 text-xs font-mono tracking-wide">
            No account needed · Free
          </p>
        </div>

      </div>
    </main>
  );
}
