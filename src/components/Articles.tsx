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
      gsap.to(".track", {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          pin: true,
          scrub: true,
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
        },
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="studies" className="overflow-hidden">
      <div className="track flex flex-col md:flex-row md:motion-reduce:flex-col">
        {articles.map((a) => (
          <article key={a.title} className="relative h-svh w-full shrink-0">
            <img src={a.image} alt={a.title} className="h-full w-full object-cover opacity-60" />
            <div className="absolute bottom-10 left-6">
              <h2 className="font-serif text-6xl font-semibold uppercase md:text-9xl">{a.title}</h2>
              <p className="mt-2 font-mono text-sm">{a.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}