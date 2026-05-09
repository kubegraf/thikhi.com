import { useEffect, useState } from "react";

const LINES = [
  "$ thikhi --boot",
  "init :: connecting to night mesh",
  "scan :: 8,420 drivers within 4 km",
  "auth :: device 0xA84F · trusted",
  "match :: opening dispatch port :: 9001",
  "ready :: hold breath. tap GO.",
];

export default function Scene01_Boot() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((x) => Math.min(x + 1, LINES.length)), 380);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative flex h-screen items-center justify-center px-6 pt-20 pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="orb absolute -top-32 -left-20 h-[460px] w-[460px] rounded-full bg-neon/10 blur-[120px]" />
        <div className="orb absolute -bottom-24 right-0 h-[420px] w-[420px] rounded-full bg-magenta/10 blur-[120px]" />
      </div>

      <div className="relative grid w-full max-w-6xl gap-10 lg:grid-cols-[1.2fr_minmax(0,1fr)] lg:items-center">
        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-magenta-2">
            // scene 01 / boot
          </span>
          <h1 style={{ fontFamily: "var(--font-display)" }} className="mt-4 text-[68px] leading-[0.95] tracking-[0.02em] sm:text-[112px] lg:text-[148px]">
            <span className="block glow text-neon">A RIDE</span>
            <span className="block">THAT HITS</span>
            <span className="block glow-mg text-magenta">DIFFERENT.</span>
          </h1>
          <p className="mt-7 max-w-md font-mono text-[13px] leading-relaxed text-ink-muted">
            Thikhi is the after-hours, late-night, mid-rain, no-surge ride network. For night-owls. For drivers who like nights better than days. For the city in between.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#match" className="inline-flex items-center gap-2 border border-neon bg-neon px-6 py-3 font-mono text-[13px] font-bold text-bg hover:bg-neon-2">
              SCROLL_TO_RUN ↓
            </a>
            <a href="#drive" className="inline-flex items-center gap-2 border border-magenta bg-bg px-6 py-3 font-mono text-[13px] font-bold text-magenta hover:bg-magenta hover:text-bg">
              I_DRIVE →
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-sm border border-neon/40 bg-bg-2/80 p-6 font-mono text-[13px] shadow-[0_0_60px_rgba(0,255,136,0.20)]">
            <div className="flex items-center justify-between border-b border-rule pb-2">
              <span className="text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">~ / thikhi.shell</span>
              <span className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-magenta" />
                <span className="h-2 w-2 rounded-full bg-warn" />
                <span className="h-2 w-2 rounded-full bg-neon" />
              </span>
            </div>
            <pre className="mt-4 space-y-1.5">
              {LINES.slice(0, n).map((l, i) => (
                <div key={i} className={i === 0 ? "text-neon" : "text-ink-muted"}>
                  {i === 0 && <span className="text-magenta">›</span>} {l}
                </div>
              ))}
              {n < LINES.length && <div className="text-neon cursor">_</div>}
              {n >= LINES.length && (
                <div className="mt-3">
                  <div className="text-neon glow">[ READY ]</div>
                  <div className="mt-2 text-ink-dim">press <span className="rounded border border-rule-strong bg-bg-3 px-1.5 py-0.5 text-ink">↓</span> to dispatch</div>
                </div>
              )}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
