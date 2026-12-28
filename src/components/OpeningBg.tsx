"use client";

import { useEffect, useRef, useState } from "react";
import Lightfall from "@/components/Lightfall";

export default function OpeningBg() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setActive(e.intersectionRatio >= 0.35), { threshold: [0, 0.35] });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      {active && (
        <Lightfall colors={["#a855f7"]} backgroundColor="#7c3aed" speed={0.3} streakCount={2} streakWidth={0.8}
          twinkle={1} backgroundGlow={0.1} headGlow={0.6} bloom={0.35} mouseInteraction={false}
          streakLength={1} density={0.6} glow={1} depth={0.5} zoom={3} fade={0} lightMode={false} />
      )}
    </div>
  );
}