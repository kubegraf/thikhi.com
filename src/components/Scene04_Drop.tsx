export default function Scene04_Drop() {
  return (
    <section className="relative flex h-screen items-center justify-center px-6 pt-20 pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb absolute -bottom-32 left-1/4 h-[460px] w-[460px] rounded-full bg-magenta/10 blur-[120px]" />
      </div>
      <div className="relative w-full max-w-5xl text-center">
        <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-magenta-2">
          // scene 04 / drop
        </span>
        <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[68px] leading-[0.92] tracking-[0.02em] sm:text-[140px]">
          <span className="block">DROP.</span>
          <span className="block glow text-neon">TIP.</span>
          <span className="block glow-mg text-magenta">GHOST.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl font-mono text-[13.5px] leading-relaxed text-ink-muted">
          The ride ends with a tap. No 5-screen rating ladder. No "did you reach safely" guilt-pop. We trust your night.
        </p>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 font-mono">
          {[
            { k: "DROP_TIME", v: "0.8s", c: "neon" },
            { k: "RATE", v: "1-tap", c: "magenta" },
            { k: "TIP", v: "preset", c: "cyan" },
          ].map((s) => {
            const accent = s.c === "neon" ? "text-neon border-neon" : s.c === "magenta" ? "text-magenta border-magenta" : "text-cyan border-cyan";
            return (
              <div key={s.k} className={`border bg-bg-2/80 p-5 ${accent}`}>
                <div className="text-[10px] uppercase tracking-[0.22em] text-ink-dim">{s.k}</div>
                <div style={{ fontFamily: "var(--font-display)" }} className="mt-1 text-[44px] leading-none">{s.v}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
