"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/Reveal";
import RollText from "@/components/RollText";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".rise", {
        y: 60,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: root.current, start: "top 50%" },
      });
    });

    gsap.matchMedia().add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".hero-img",
        { yPercent: -8, scale: 1.2 },
        {
          yPercent: 8,
          scale: 1.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="z-10 bg-bg relative flex min-h-svh items-end overflow-hidden pt-24">
      <picture>
        <source media="(max-width: 767px)" srcSet="/hero-m.webp" />
        <img src="/hero.webp" alt="Model wearing a Velnoir hoodie" fetchPriority="high" decoding="async" className="hero-img absolute inset-0 h-full w-full object-cover md:object-[75%_center]" />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-deep to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg to-transparent" />
      <div className="relative w-full px-5 pb-8 md:px-10">
        <p className="rise inline-block -rotate-2 bg-accent px-3 py-1 text-xs font-bold uppercase text-deep">Vol. 02 pre-order open</p>
        <h1 className="mt-3 font-serif text-[clamp(3.25rem,8vw,7rem)] uppercase leading-[1.05]">
          <Reveal delay={100}>Presence <em>over</em></Reveal>
          <Reveal delay={220}>noise.</Reveal>
        </h1>
        <div className="rise mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-sm text-sm text-text/80">Small pre-order runs. Once a drop closes, it's gone.</p>
          <div className="flex gap-3 text-xs font-bold uppercase">
            <a href="#catalog" className="press fill-accent rounded-full px-6 py-3"><RollText text="Pre-order now" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}