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
      gsap.from(".rise", {
            y: 60,
            opacity: 0,
            stagger: 0.12,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: { trigger: root.current, start: "top 50%" },
        });
      gsap.to(".hero-img", {
        scale: 1.15,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative flex h-svh items-end overflow-hidden bg-deep">
      <img src="/hero.jpg" alt="Model wearing a Velnoir hoodie" className="hero-img absolute inset-0 h-full w-full object-cover object-[75%_center]" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/60 to-transparent" />
      <div className="relative max-w-xl px-5 pb-10 md:px-8">
        <p className="rise inline-block rounded-full border border-band bg-band/60 px-3 py-1 font-mono text-xs uppercase">
          Collection 02, pre-order open
        </p>
        <h1 className="rise mt-4 font-serif text-5xl font-semibold uppercase leading-none md:text-7xl">
          Presence <em className="font-normal lowercase">over</em> noise.
        </h1>
        <p className="rise mt-4 text-muted">
          420 GSM obsidian cotton, brutalist proportions, and reflective gothic sigils for those who move in silence.
        </p>
        <div className="rise mt-6 flex flex-wrap gap-3 font-mono text-xs uppercase">
          <a href="#shop" className="rounded-full bg-accent px-5 py-3 text-deep">Shop Drop #02</a>
          <a href="#studies" className="rounded-full border border-line px-5 py-3">Nocturnal studies</a>
        </div>
      </div>
    </section>
  );
}