"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerEffect(ScrollTrigger);

export default function SmoothScroll() {
    useEffect(() => {
     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
     if (window.matchMedia("(pointer: coarse)").matches) return;
        const lenis = new Lenis({ anchors: true, lerp: 0.08 });
        lenis.on("scroll", ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        };
    }, []);

    return null;
}