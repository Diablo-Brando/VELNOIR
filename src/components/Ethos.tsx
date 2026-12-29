"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";

const DarkVeil = dynamic(() => import("@/components/DarkVeil"), { ssr: false });

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Ethos() {
  const root = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".line", {
        opacity: 0.1,
        y: 30,
        stagger: 0.3,
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "center center", scrub: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="about" className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 py-40 md:py-48 text-center">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(transparent,black_25%,black_75%,transparent)]">
        <DarkVeil speed={0.4} dpr={isMobile ? 0.75 : 1.5} quality={isMobile ? 0.3 : 0.5} />
      </div>
      <h2 className="font-serif text-4xl font-semibold uppercase leading-tight md:text-6xl">
        <span className="line block">Redefining <em className="font-normal">silence,</em></span>
        <span className="line block">cutting <em className="font-normal">heavyweight</em> form</span>
        <span className="line block">for those who <em className="font-normal">remain.</em></span>
      </h2>
      <p className="mt-10 max-w-md text-sm text-muted">
        Strictly small-batch pre-order runs. Once a drop closes, its patterns are archived permanently.
      </p>
    </section>
  );
}