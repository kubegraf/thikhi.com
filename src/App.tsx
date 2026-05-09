import { useEffect, useRef, useState } from "react";
import Scene01 from "./components/Scene01_Boot";
import Scene02 from "./components/Scene02_Match";
import Scene03 from "./components/Scene03_InCab";
import Scene04 from "./components/Scene04_Drop";
import Scene05 from "./components/Scene05_Pay";
import Scene06 from "./components/Scene06_Drive";
import SceneCTA from "./components/SceneCTA";
import EdgeChrome from "./components/EdgeChrome";

const SCENES = [
  { id: "boot", label: "BOOT" },
  { id: "match", label: "MATCH" },
  { id: "incab", label: "RIDE" },
  { id: "drop", label: "DROP" },
  { id: "pay", label: "PAY" },
  { id: "drive", label: "DRIVE_W_US" },
  { id: "cta", label: "RUN_IT" },
];

export default function App() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = () => {
      const top = el.scrollTop;
      const i = Math.round(top / window.innerHeight);
      if (i !== active) setActive(i);
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, [active]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-bg text-ink">
      <EdgeChrome scenes={SCENES} active={active} />

      <div ref={ref} className="scroll-snap relative">
        <div id="boot" className="snap-item"><Scene01 /></div>
        <div id="match" className="snap-item"><Scene02 /></div>
        <div id="incab" className="snap-item"><Scene03 /></div>
        <div id="drop" className="snap-item"><Scene04 /></div>
        <div id="pay" className="snap-item"><Scene05 /></div>
        <div id="drive" className="snap-item"><Scene06 /></div>
        <div id="cta" className="snap-item"><SceneCTA /></div>
      </div>

      {/* CRT overlay */}
      <div aria-hidden="true" className="crt-scan pointer-events-none fixed inset-0 z-50 opacity-40" />
    </div>
  );
}
