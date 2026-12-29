"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RollText from "@/components/RollText";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const nav = [["Campaign", "#top"], ["Articles", "#article"], ["Catalog", "#catalog"], ["About Us", "#about"]];

export default function Header() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const brand = root.current!.querySelector<HTMLElement>(".brand")!;
    const small = () => 130 / brand.offsetWidth; // lebar akhir 130px

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: true, invalidateOnRefresh: true },
      });
      tl.fromTo(brand,
        {
          x: () => (window.innerWidth - brand.offsetWidth) / 2 - brand.offsetLeft,
          y: () => (window.innerHeight - brand.offsetHeight) / 2 - brand.offsetTop,
          scale: 1,
        },
        { x: 0, y: 0, scale: small, ease: "none" }
      );
      tl.fromTo(".chrome", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.8);
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(brand, { scale: small });
    });

    gsap.set(brand, { autoAlpha: 1 });
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    ScrollTrigger.create({
      trigger: document.getElementById("catalog"),
      start: "top 60px",
      end: "bottom top",
      refreshPriority: -1,
      toggleClass: { targets: root.current!.querySelector(".order-btn"), className: "on-catalog" },
    });
  }, { scope: root });

  return (
    <header ref={root} className="font-mono text-xs uppercase">
      <a href="#opening" aria-label="Velnoir" className="brand invisible fixed left-5 top-4 z-30 flex origin-top-left items-center whitespace-nowrap font-serif text-[13vw] font-semibold leading-none">
        <img src="/logovelnoir.webp" alt="" className="mr-[0.03em] -my-[0.1em] h-[1.08em] w-[1.08em] -translate-y-[0.09em] object-contain" />
        <span className="[-webkit-text-stroke:0.025em_#000] [paint-order:stroke_fill]">VELNOIR</span>
      </a>
      <nav className="nav-glass chrome invisible fixed left-1/2 top-4 z-20 hidden -translate-x-1/2 rounded-full md:flex">
        {nav.map(([name, href]) => (
          <a key={name} href={href} aria-label={name} className="squiggle whitespace-nowrap rounded-full px-3 py-1.5">
            {name.split("").map((c, i) => (
              <span key={i} aria-hidden style={{ animationDelay: `${i * 35}ms` }} className="inline-block whitespace-pre">{c}</span>
            ))}
          </a>
        ))}
      </nav>
      <a href="#catalog" className="order-btn press chrome invisible fixed right-5 top-4 z-20 rounded-full px-4 py-2">
        <RollText text="Order" />
      </a>
    </header>
  );
}