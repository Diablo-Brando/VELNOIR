"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function OpeningSink({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.25, invalidateOnRefresh: true },
      });
      tl.to(".sink", { y: () => (root.current?.offsetHeight || window.innerHeight) * 0.75, scale: 0.95, ease: "none" }, 0)
        .to(".shade", { opacity: 0.85, ease: "none" }, 0);
    });
  }, { scope: root });

  return (
    <section ref={root} id="opening" className="relative h-lvh min-h-dvh overflow-hidden">
      <div className="sink absolute inset-0 will-change-transform">{children}</div>
      <div aria-hidden className="shade pointer-events-none absolute inset-0 bg-black opacity-0 will-change-[opacity]" />
    </section>
  );
}