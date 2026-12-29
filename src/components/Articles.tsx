"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { articles } from "@/lib/products";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Articles() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => window.innerWidth * (articles.length - 1);
      const slide = gsap.to(".track", {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: { trigger: root.current, pin: true, scrub: true, end: () => `+=${distance()}`, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".art-img").forEach((img) => {
        gsap.fromTo(img, { xPercent: -8, scale: 1.2 }, {
          xPercent: 8, scale: 1.2, ease: "none",
          scrollTrigger: { trigger: img.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
        });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="article" className="overflow-hidden">
      <div className="track flex flex-col md:flex-row md:motion-reduce:flex-col">
        {articles.map((a) => (
          <article key={a.title} className="relative h-svh w-full shrink-0 overflow-hidden">
            <div className="blend absolute inset-0">
              <picture className="block h-full w-full">
                <source media="(max-width: 767px)" srcSet={a.mobile} />
                <img src={a.image} alt={a.title} loading="lazy" decoding="async" className="art-img h-full w-full object-cover opacity-70" />
              </picture>
            </div>
            <div className="absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-bg to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg to-transparent" />
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg to-transparent" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg to-transparent" />
            <div className="absolute bottom-12 left-6 md:left-12">
              <h2 className="font-serif text-5xl font-semibold uppercase md:text-8xl">{a.title}</h2>
              <p className="mt-2 font-mono text-sm">{a.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}