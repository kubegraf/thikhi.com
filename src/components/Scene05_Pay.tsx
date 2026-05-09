export default function Scene05_Pay() {
  return (
    <section className="relative flex h-screen items-center justify-center px-6 pt-20 pb-16">
      <div className="relative w-full max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_minmax(0,1fr)] lg:items-center">
          <div>
            <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-magenta-2">
              // scene 05 / pay
            </span>
            <h2 style={{ fontFamily: "var(--font-display)" }} className="mt-3 text-[60px] leading-[0.95] tracking-[0.02em] sm:text-[110px]">
              <span className="block">PRICE TAG ?</span>
              <span className="block glow text-neon">LOCKED.</span>
              <span className="block">SURGE ?</span>
              <span className="block glow-mg text-magenta">CAPPED · 1.2×</span>
            </h2>
            <p className="mt-6 max-w-md font-mono text-[13.5px] leading-relaxed text-ink-muted">
              Thikhi caps surge at 1.2× — even on New Year's Eve. We dispatch farther, not pricier. Drivers earn their Saturday from rides, not from your panic.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-sm border border-rule-strong bg-bg-2 p-5 font-mono shadow-[0_0_60px_rgba(255,0,255,0.18)]">
              <div className="flex items-center justify-between border-b border-rule pb-2 text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">
                <span>RECEIPT_8412</span>
                <span className="text-neon">PAID</span>
              </div>
              <div className="mt-4 space-y-2 text-[13px]">
                <Row k="BASE" v="₹40" />
                <Row k="DISTANCE · 4.2KM" v="₹26" />
                <Row k="TIME · 14M" v="₹14" />
                <Row k="SURGE · 1.0×" v="—" tone="neon" />
                <Row k="NIGHT_BONUS_TO_DRIVER" v="+₹14" tone="magenta" />
              </div>
              <div className="mt-3 border-t border-rule pt-3 flex items-baseline justify-between">
                <span className="text-[10.5px] uppercase tracking-[0.22em] text-ink-dim">TOTAL</span>
                <span style={{ fontFamily: "var(--font-display)" }} className="text-[44px] text-neon glow">₹84</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11.5px] text-ink-dim">
                <span>UPI · GPAY_8821</span>
                <span>03:48 / 9 MAY 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ k, v, tone }: { k: string; v: string; tone?: "neon" | "magenta" }) {
  const c = tone === "neon" ? "text-neon" : tone === "magenta" ? "text-magenta-2" : "text-ink";
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-dim">{k}</span>
      <span className={c}>{v}</span>
    </div>
  );
}
