"use client";

import { useEffect, useRef, useState } from "react";
import Lightfall from "@/components/Lightfall";

const COLORS = ["#a855f7"];

export default function OpeningBg() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setActive(e.intersectionRatio >= 0.05),
      { threshold: [0, 0.05] }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 contain-strict">
      <Lightfall
        paused={!active}
        colors={COLORS}
        backgroundColor="#7c3aed"
        speed={0.3}
        streakCount={2}
        streakWidth={0.8}
        twinkle={1}
        backgroundGlow={0.1}
        headGlow={0.6}
        bloom={0.05}
        mouseInteraction={false}
        holdToWarp={false}
        streakLength={1}
        density={0.6}
        glow={1}
        depth={0.5}
        zoom={3}
        fade={0}
        lightMode={false}
      />
    </div>
  );
}