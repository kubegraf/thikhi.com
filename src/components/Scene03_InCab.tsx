export default function Scene03_InCab() {
  return (
    <section className="relative flex h-screen items-center justify-center px-6 pt-20 pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,136,0.08),transparent_60%)]" />
        <div className="absolute inset-y-0 left-1/2 h-full w-px bg-gradient-to-b from-transparent via-neon to-transparent opacity-30 scan-line" />
      </div>
      <div className="relative grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_minmax(0,1fr)] lg:items-center">
        <div>
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-magenta-2">
            // scene 03 / in-cab
          </span>
          <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[60px] leading-[0.95] tracking-[0.02em] sm:text-[100px]">
            <span className="block">YOUR RIDE,</span>
            <span className="block glow-mg text-magenta">PRIVATE BY</span>
            <span className="block glow text-neon">DEFAULT.</span>
          </h2>
          <ul className="mt-7 space-y-3 font-mono text-[13.5px] text-ink-muted">
            {[
              "live trip beam to a chosen contact, encrypted",
              "in-app sos · routes to closest dispatcher · 24/7",
              "no ad-tech · no driver-to-rider PII",
              "AI-monitored route deviation · gentle nudge if off-pattern",
            ].map((t) => (
              <li key={t} className="flex gap-3"><span className="text-neon">›</span><span>{t}</span></li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-[300px]">
          <div className="absolute -inset-3 rounded-3xl bg-neon/15 blur-2xl" />
          <div className="relative rounded-[36px] border border-neon/40 bg-bg-2 p-3 shadow-[0_0_60px_rgba(0,255,136,0.25)]">
            <div className="overflow-hidden rounded-[30px] border border-rule">
              <div className="flex items-center justify-between bg-bg-3 px-5 py-2 font-mono text-[10px] text-ink-muted">
                <span>03:48</span>
                <span className="text-neon">RIDING</span>
                <span>87%</span>
              </div>
              <div className="relative h-[400px] bg-bg-3">
                {/* pseudo street grid */}
                <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full">
                  <defs>
                    <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.4" />
                    </pattern>
                  </defs>
                  <rect width="200" height="300" fill="url(#g)" />
                  <path d="M 0 60 L 200 60 M 0 220 L 200 220 M 60 0 L 60 300 M 140 0 L 140 300" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
                  <path d="M 100 280 L 100 220 L 60 220 L 60 60 L 140 60 L 140 30" stroke="#00ff88" strokeWidth="2" strokeDasharray="6 4" fill="none" />
                  <circle cx="100" cy="280" r="6" fill="#00ff88" />
                  <circle cx="140" cy="30" r="6" fill="#ff00ff" />
                  <g>
                    <circle cx="100" cy="170" r="6" fill="#00ff88" className="orb" />
                    <text x="100" y="173" textAnchor="middle" fill="#000" fontSize="6" fontWeight="700">YOU</text>
                  </g>
                </svg>
              </div>
              <div className="space-y-3 bg-bg-2 px-4 py-4 font-mono text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="text-ink-dim">DRIVER</span>
                  <span className="text-ink">RAJIV K · ★4.97</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-dim">VEHICLE</span>
                  <span className="text-ink">EV6 · WHITE · MH04 7821</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-ink-dim">FARE</span>
                  <span className="text-neon glow">₹84 · LOCKED</span>
                </div>
                <button className="mt-2 w-full rounded-sm border border-magenta bg-magenta/10 py-2 text-[12px] font-bold text-magenta">
                  SHARE_TRIP →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
