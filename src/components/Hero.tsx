"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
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
    <section ref={root} id="top" className="relative flex h-svh items-end overflow-hidden bg-deep">
      <img src="/hero.webp" alt="Model wearing a Velnoir hoodie" className="hero-img absolute inset-0 h-full w-full object-cover object-[75%_center] opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/50 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-deep to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg to-transparent" />
      <div className="relative max-w-3xl px-5 pb-10 md:px-8">
        <p className="rise inline-block rounded-full border border-band bg-band/60 px-3 py-1 font-mono text-xs uppercase">
          <span className="shimmer-text">Collection 02, pre-order open</span>
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.5vw,4.5rem)] font-semibold uppercase leading-none">
          <Reveal delay={150}>Presence <em>over</em></Reveal>
          <Reveal delay={300}>noise.</Reveal>
        </h1>
        <p className="rise mt-4 max-w-md text-sm text-muted md:text-base">
          420 GSM obsidian cotton, brutalist proportions, and reflective gothic sigils for those who move in silence.
        </p>
        <div className="rise mt-6 flex flex-wrap gap-3 font-mono text-xs uppercase">
          <a href="#shop" className="press flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-deep">
            <RollText text="Shop Drop #02" /> <ArrowUpRight size={14} />
          </a>
          <a href="#studies" className="press fill rounded-full border border-line px-6 py-3">
            <RollText text="Nocturnal studies" />
          </a>
        </div>
      </div>
    </section>
  );
}