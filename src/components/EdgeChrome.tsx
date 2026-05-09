interface Scene { id: string; label: string }

const TICKER = [
  "RIDE_8412 / DISPATCHED",
  "DRIVER_201 · 4.97 ★",
  "ETA_03·48",
  "FARE_LOCKED · ₹84",
  "EV · LIVE",
  "BANDRA_W → BKC",
  "NIGHT_MODE · ON",
  "SURGE · 1.0×",
  "HUMAN_SUPPORT · 0.0s",
  "RIDE_8413 / SCANNING",
];

export default function EdgeChrome({ scenes, active }: { scenes: Scene[]; active: number }) {
  return (
    <>
      {/* Top header */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-rule bg-bg/70 px-5 py-3 backdrop-blur-md sm:px-8">
        <div className="flex items-center gap-3">
          <span style={{ fontFamily: "var(--font-display)" }} className="text-[24px] tracking-[0.06em] glow text-neon">
            THIKHI
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-dim flicker">
            // a ride that hits different
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10.5px] text-ink-muted sm:inline">v0.4 · NIGHT_BUILD</span>
          <a href="#cta" className="rounded-sm border border-neon bg-neon/10 px-3 py-1.5 font-mono text-[12px] font-bold text-neon hover:bg-neon hover:text-bg">
            RUN_IT →
          </a>
        </div>
      </header>

      {/* Side scene rail (desktop) */}
      <nav aria-label="Scenes" className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 sm:block">
        <ul className="flex flex-col gap-3">
          {scenes.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`flex items-center gap-2 transition-colors ${
                  i === active ? "text-neon" : "text-ink-dim hover:text-ink"
                }`}
              >
                <span className={`block transition-all ${i === active ? "h-3 w-3 bg-neon" : "h-1 w-3 bg-ink-dim"}`} style={{ borderRadius: 1 }} />
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em]">
                  {String(i + 1).padStart(2, "0")} / {s.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom ticker */}
      <div className="fixed inset-x-0 bottom-0 z-40 overflow-hidden border-t border-rule bg-bg/80 py-2 backdrop-blur-md">
        <div className="absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-bg to-transparent" />
        <div className="absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-bg to-transparent" />
        <div className="ticker flex w-max gap-7 whitespace-nowrap font-mono text-[11px] text-ink-muted">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-neon" />
              <span>{t}</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
