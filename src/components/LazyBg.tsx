"use client";

import { useEffect, useRef, useState } from "react";

export default function LazyBg({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {visible && <div className="h-1/2 w-1/2 origin-top-left scale-[2]">{children}</div>}
    </div>
  );
}