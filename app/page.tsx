import Link from 'next/link';

export default function Home() {
  return (
    <main className="relative flex-1 flex flex-col items-center justify-center min-h-screen px-6 py-16 z-10">
      {/* Ambient gradient top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-teal-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="w-full max-w-xl flex flex-col items-center text-center gap-10">

        {/* Badge */}
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-400/20 bg-teal-400/5 text-teal-300 text-xs font-mono tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-glow-pulse" />
            4 · 7 · 8 Breathing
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
            Stress and anxiety live in shallow breathing. This guided technique resets your nervous system — right now.
          </p>
        </div>

        {/* How it works card */}
        <div className="animate-fade-in-up-delay-2 w-full">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-6 md:p-8">
            <p className="text-xs font-mono text-slate-500 tracking-widest uppercase mb-6">How it works</p>

            <div className="grid grid-cols-3 gap-4">
              <StepCard
                number="4"
                unit="seconds"
                label="Inhale"
                color="text-teal-300"
                glowColor="bg-teal-400/10"
                description="through your nose"
              />
              <StepCard
                number="7"
                unit="seconds"
                label="Hold"
                color="text-indigo-300"
                glowColor="bg-indigo-400/10"
                description="hold still"
              />
              <StepCard
                number="8"
                unit="seconds"
                label="Exhale"
                color="text-teal-400"
                glowColor="bg-teal-400/[0.08]"
                description="through your mouth"
              />
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.05]">
              <p className="text-slate-400 text-sm font-light">
                Repeat <span className="text-white">3 cycles</span> · Total time: <span className="text-white">~57 seconds</span>
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="animate-fade-in-up-delay-3 flex flex-col items-center gap-4 w-full">
          <Link
            href="/breathe"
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
            No account needed · Free · 3 cycles
          </p>
        </div>

      </div>
    </main>
  );
}

function StepCard({
  number,
  unit,
  label,
  color,
  glowColor,
  description,
}: {
  number: string;
  unit: string;
  label: string;
  color: string;
  glowColor: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className={`w-12 h-12 rounded-xl ${glowColor} flex items-center justify-center mb-1`}>
        <span className={`text-2xl font-light ${color}`} style={{ fontFamily: 'var(--font-cormorant)' }}>
          {number}
        </span>
      </div>
      <div>
        <p className={`text-sm font-medium ${color}`}>{label}</p>
        <p className="text-xs text-slate-500 mt-0.5">{unit}</p>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed hidden md:block">{description}</p>
      </div>
    </div>
  );
}
