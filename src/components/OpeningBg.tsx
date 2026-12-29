"use client";

import { useEffect, useRef, useState } from "react";
import Lightfall from "@/components/Lightfall";

const COLORS = ["#a855f7"];

export default function OpeningBg() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);

    const observer = new IntersectionObserver(
      ([e]) => setActive(e.intersectionRatio >= 0.05),
      { threshold: [0, 0.05] }
    );
    observer.observe(ref.current!);
    return () => {
      mq.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 contain-strict">
      <Lightfall
        paused={!active}
        dpr={isMobile ? 1 : 1.5}
        colors={COLORS}
        backgroundColor="#7c3aed"
        speed={0.3}
        streakCount={isMobile ? 1 : 2}
        streakWidth={0.8}
        twinkle={1}
        backgroundGlow={0.1}
        headGlow={0.6}
        bloom={isMobile ? 0 : 0.05}
        mouseInteraction={false}
        holdToWarp={false}
        streakLength={1}
        density={isMobile ? 0.35 : 0.6}
        glow={1}
        depth={0.5}
        zoom={3}
        fade={0}
        lightMode={false}
      />
    </div>
  );
}