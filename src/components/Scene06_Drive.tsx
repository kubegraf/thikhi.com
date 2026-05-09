export default function Scene06_Drive() {
  return (
    <section id="drive" className="relative flex h-screen items-center justify-center px-6 pt-20 pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="orb absolute top-0 left-0 h-[460px] w-[460px] rounded-full bg-cyan/10 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,1.2fr)] lg:items-center">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-magenta-2">
              // scene 06 / drive_w_us
            </span>
            <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[60px] leading-[0.95] tracking-[0.02em] sm:text-[112px]">
              <span className="block">DAYS WERE</span>
              <span className="block">NEVER YOUR</span>
              <span className="block glow text-neon">SCENE.</span>
            </h2>
            <p className="mt-6 max-w-md font-mono text-[13.5px] leading-relaxed text-ink-muted">
              Thikhi pays a night-bonus on every ride after 11pm. Lower commission than incumbents. Real humans on the dispatch phone. Weekly cash-out. Same-day if you need it.
            </p>
            <a href="#cta" className="mt-7 inline-flex items-center gap-2 border border-cyan bg-cyan/10 px-6 py-3 font-mono text-[13px] font-bold text-cyan hover:bg-cyan hover:text-bg">
              I_DRIVE →
            </a>
          </div>

          <div className="rounded-sm border border-rule-strong bg-bg-2 p-6 font-mono">
            <div className="flex items-center justify-between border-b border-rule pb-2 text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">
              <span>DRIVER_201 / WEEK_19</span>
              <span className="text-neon">+18% MoM</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Box k="RIDES" v="184" />
              <Box k="HOURS" v="36" />
              <Box k="TIPS" v="₹2,140" tone="magenta" />
              <Box k="NIGHT_BONUS" v="₹3,200" tone="cyan" />
            </div>
            <div className="mt-5 rounded-sm border border-neon bg-neon/10 p-5">
              <div className="text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">PAYOUT · FRIDAY</div>
              <div style={{ fontFamily: "var(--font-display)" }} className="mt-1 text-[64px] leading-none text-neon glow">
                ₹32,840
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Box({ k, v, tone }: { k: string; v: string; tone?: "magenta" | "cyan" }) {
  const c = tone === "magenta" ? "text-magenta-2 border-magenta/40" : tone === "cyan" ? "text-cyan border-cyan/40" : "border-rule";
  return (
    <div className={`border bg-bg-3 p-3 ${c}`}>
      <div className="text-[10px] uppercase tracking-[0.18em] text-ink-dim">{k}</div>
      <div className="mt-1 text-[20px] font-bold">{v}</div>
    </div>
  );
}
