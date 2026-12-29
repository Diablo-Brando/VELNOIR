"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="block overflow-hidden pb-1">
      <span style={{ transitionDelay: `${delay}ms` }}
        className={`block transition-transform duration-1000 ease-[cubic-bezier(.16,1,.3,1)] motion-reduce:transition-none ${show ? "translate-y-0" : "translate-y-full"}`}>
        {children}
      </span>
    </span>
  );
}