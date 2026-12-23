"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".letter", { yPercent: 110, stagger: 0.06, duration: 1, ease: "power4.out" });
      gsap.to(".hero-img", {
        scale: 1.2,
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} className="relative h-svh overflow-hidden">
      <img src="/hero.jpg" alt="Velnoir latest drop" className="hero-img h-full w-full object-cover opacity-70" />
      <h1 aria-label="Velnoir" className="absolute inset-x-0 bottom-6 flex justify-center overflow-hidden text-[15vw] font-black leading-none font-stretch-expanded">
        {"VELNOIR".split("").map((c, i) => (
          <span key={i} aria-hidden className="letter inline-block">{c}</span>
        ))}
      </h1>
    </section>
  );
}