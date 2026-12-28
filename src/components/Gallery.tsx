"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

type Props = { title: string; images: string[]; open: boolean; onClose: () => void };

export default function Gallery({ title, images, open, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    track.current?.scrollTo({ left: 0 });
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  const slide = (dir: number) =>
    track.current?.scrollBy({ left: dir * (track.current.firstElementChild!.clientWidth + 16), behavior: "smooth" });

  return (
    <dialog ref={dialog} onClose={onClose} data-lenis-prevent aria-label={title}
      className="gallery m-0 h-svh max-h-none w-screen max-w-none bg-deep/95 p-0 text-text">
      <div className="flex h-full flex-col justify-center gap-4">
        <div className="flex items-center justify-between px-5">
          <p className="font-serif text-2xl uppercase">{title}</p>
          <button onClick={() => dialog.current?.close()} aria-label="Tutup" className="press rounded-full border border-line p-3"><X size={20} /></button>
        </div>
        <div ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-contain px-5 [scrollbar-width:none]">
          {images.map((src, i) => (
            <img key={src} src={src} alt={`${title} foto ${i + 1}`} style={{ animationDelay: `${i * 90}ms` }}
              className="shot aspect-[4/5] w-[min(82vw,56svh)] shrink-0 snap-center object-cover" />
          ))}
        </div>
        <div className="flex justify-center gap-3">
          <button onClick={() => slide(-1)} aria-label="Sebelumnya" className="press rounded-full border border-line p-3"><ArrowLeft size={20} /></button>
          <button onClick={() => slide(1)} aria-label="Berikutnya" className="press rounded-full border border-line p-3"><ArrowRight size={20} /></button>
        </div>
      </div>
    </dialog>
  );
}