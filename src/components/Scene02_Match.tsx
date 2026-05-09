import { useEffect, useState } from "react";

const STAGES = [
  { l: "scanning night-mesh", n: "0.4s" },
  { l: "12 drivers within 4km", n: "0.6s" },
  { l: "matching · driver_201", n: "1.1s" },
  { l: "ETA locked · 03:48", n: "1.4s" },
  { l: "fare locked · ₹84", n: "1.8s" },
  { l: "dispatch sent. wait.", n: "2.1s" },
];

export default function Scene02_Match() {
  const [k, setK] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setK((x) => (x + 1) % (STAGES.length + 1)), 800);
    return () => window.clearInterval(id);
  }, []);
  return (
    <section className="relative flex h-screen items-center justify-center px-6 pt-20 pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb absolute -top-20 right-0 h-[360px] w-[360px] rounded-full bg-cyan/10 blur-[120px]" />
      </div>
      <div className="relative w-full max-w-6xl text-center">
        <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-magenta-2">
          // scene 02 / match
        </span>
        <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[64px] leading-[0.95] tracking-[0.02em] sm:text-[120px]">
          <span className="block">DRIVER FOUND</span>
          <span className="block glow text-neon">IN 1.8 SECONDS.</span>
        </h2>

        <div className="mx-auto mt-10 grid max-w-3xl gap-2 text-left">
          {STAGES.map((s, i) => {
            const done = i < k;
            const cur = i === k;
            return (
              <div
                key={s.l}
                className={`flex items-center gap-4 border-l-2 px-4 py-2 font-mono text-[14px] transition-colors ${
                  done ? "border-neon text-neon" : cur ? "border-magenta text-magenta-2 glow-mg" : "border-rule text-ink-dim"
                }`}
              >
                <span className="w-12 text-[11.5px]">{s.n}</span>
                <span className="flex-1">{s.l}</span>
                <span className="text-[11.5px]">{done ? "✓" : cur ? "···" : "·"}</span>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-xl font-mono text-[12.5px] leading-relaxed text-ink-muted">
          Thikhi runs a night-mesh: every driver online in your city pings every 200ms. Match in &lt;2s. Locked fare before the door clicks.
        </p>
      </div>
    </section>
  );
}
