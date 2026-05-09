export default function SceneCTA() {
  return (
    <section id="cta" className="relative flex h-screen items-center justify-center px-6 pt-20 pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-neon/10 blur-[140px]" />
      </div>
      <div className="relative w-full max-w-5xl text-center">
        <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[68px] leading-[0.92] tracking-[0.02em] sm:text-[160px]">
          <span className="block">RUN</span>
          <span className="block glow text-neon">IT</span>
          <span className="block glow-mg text-magenta">TONIGHT.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-md font-mono text-[13.5px] leading-relaxed text-ink-muted">
          Not for everyone. Built for the ones who run their day after midnight.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#" className="inline-flex items-center gap-3 border border-neon bg-neon px-6 py-3 font-mono text-[13px] font-bold text-bg hover:bg-neon-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" /></svg>
            APP_STORE
          </a>
          <a href="#" className="inline-flex items-center gap-3 border border-magenta bg-magenta px-6 py-3 font-mono text-[13px] font-bold text-bg hover:bg-magenta-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3 1l11 10.5L3 22V1zM5 4l7 7-2 2-5-9zm9 8l8 4-8 4-2-2 2-2z" /></svg>
            PLAY_STORE
          </a>
          <a href="#drive" className="inline-flex items-center gap-2 border border-cyan bg-bg px-6 py-3 font-mono text-[13px] font-bold text-cyan hover:bg-cyan hover:text-bg">
            I_DRIVE →
          </a>
        </div>

        <div className="mt-12 font-mono text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">
          THIKHI · NIGHT_BUILD · MUMBAI · BENGALURU · DELHI · CHENNAI · 24/7 SAFETY: 1-800-THIKHI
        </div>
      </div>
    </section>
  );
}
