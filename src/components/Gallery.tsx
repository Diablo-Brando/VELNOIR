"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

type Props = { title: string; images: string[]; open: boolean; onClose: () => void };

export default function Gallery({ title, images, open, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const snapRestore = useRef(0);
  const lastWheel = useRef(0);
  const jumping = useRef(false);
  const metrics = useRef({ cardStep: 0, setWidth: 0 });

  const n = images.length;
  const copies = n > 1 ? 5 : 1;
  const midCopy = Math.floor(copies / 2);
  const midStart = midCopy * n;
  const loop = useMemo(() => {
    if (n <= 1) return images;
    return Array.from({ length: copies }, () => images).flat();
  }, [images, n, copies]);

  const jumpTo = useCallback((t: HTMLDivElement, nextLeft: number) => {
    jumping.current = true;
    t.style.scrollSnapType = "none";
    t.scrollLeft = nextLeft;
    void t.offsetWidth;
    cancelAnimationFrame(snapRestore.current);
    snapRestore.current = requestAnimationFrame(() => {
      t.style.scrollSnapType = "";
      jumping.current = false;
    });
  }, []);

  const recenterIfNeeded = useCallback(
    (t: HTMLDivElement) => {
      if (n < 2 || jumping.current) return;
      const { cardStep, setWidth } = metrics.current;
      if (!cardStep || !setWidth) return;
      const index = Math.round(t.scrollLeft / cardStep);
      const normalized = ((index % n) + n) % n;
      const targetIndex = midStart + normalized;
      if (index !== targetIndex) {
        const offset = t.scrollLeft - index * cardStep;
        jumpTo(t, targetIndex * cardStep + offset);
      }
    },
    [n, midStart, jumpTo]
  );

  useEffect(() => {
    if (!open) return;
    const dlg = dialog.current;
    const t = track.current;
    if (!dlg || !t) return;

    if (!dlg.open) dlg.showModal();
    document.documentElement.style.overflow = "hidden";

    const measure = (centerOnInit: boolean) => {
      const children = t.children;
      if (children.length === 0) return;
      const first = children[0] as HTMLElement;
      const cardWidth = first.offsetWidth;
      const gap = children.length > 1 ? (children[1] as HTMLElement).offsetLeft - first.offsetLeft - cardWidth : 16;
      const cardStep = cardWidth + gap;
      const setWidth = n > 1 ? n * cardStep : 0;
      metrics.current = { cardStep, setWidth };

      if (centerOnInit) {
        jumpTo(t, midStart * cardStep);
      }
    };

    const supportsScrollEnd = "onscrollend" in window;
    const onScroll = () => {
      if (jumping.current) return;
      clearTimeout(idle.current);
      idle.current = setTimeout(() => recenterIfNeeded(t), supportsScrollEnd ? 180 : 120);
    };
    const onScrollEnd = () => {
      clearTimeout(idle.current);
      recenterIfNeeded(t);
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheel.current < 280) return;
      lastWheel.current = now;
      const step = metrics.current.cardStep;
      if (!step) return;
      recenterIfNeeded(t);
      t.scrollBy({ left: Math.sign(e.deltaY) * step, behavior: "smooth" });
    };

    const ro = new ResizeObserver(() => measure(false));
    ro.observe(t);
    measure(true);

    t.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) t.addEventListener("scrollend", onScrollEnd, { passive: true });
    t.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      clearTimeout(idle.current);
      cancelAnimationFrame(snapRestore.current);
      ro.disconnect();
      t.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) t.removeEventListener("scrollend", onScrollEnd);
      t.removeEventListener("wheel", onWheel);
      document.documentElement.style.overflow = "";
    };
  }, [open, n, midStart, loop, jumpTo, recenterIfNeeded]);

  const slide = (dir: number) => {
    const t = track.current;
    const step = metrics.current.cardStep;
    if (!t || !step) return;
    recenterIfNeeded(t);
    t.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      data-lenis-prevent
      aria-label={title}
      className="gallery m-0 h-svh max-h-none w-screen max-w-none bg-deep/95 p-0 text-text"
    >
      <div className="flex h-full flex-col justify-center gap-4">
        <div className="flex items-center justify-between px-5">
          <p className="font-serif text-2xl uppercase">{title}</p>
          <button onClick={() => dialog.current?.close()} aria-label="Tutup" className="press rounded-full border border-line p-3">
            <X size={20} />
          </button>
        </div>
        <div
          ref={track}
          className="gallery-track relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[calc(50%_-_min(41vw,28svh))] [scrollbar-width:none]"
        >
          {loop.map((src, i) => {
              const dist = Math.abs(i - midStart);
              const animate = n > 1 ? dist <= 1 : true;
              return (
                <div
                  key={`${src}-${i}`}
                  style={animate ? { animationDelay: `${dist * 70}ms` } : undefined}
                  className={`${animate ? "shot " : ""}gallery-card iphone aspect-[4/5] w-[min(82vw,56svh)] shrink-0 snap-center`}
                >
                  <img
                    src={src}
                    alt={`${title} foto ${(((i - midStart) % n) + n) % n + 1}`}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    className="gallery-img h-full w-full object-cover"
                  />
                </div>
              );
            })}
        </div>
        <div className="flex justify-center gap-3">
          <button onClick={() => slide(-1)} aria-label="Sebelumnya" className="press rounded-full border border-line p-3">
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => slide(1)} aria-label="Berikutnya" className="press rounded-full border border-line p-3">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </dialog>
  );
}