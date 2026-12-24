"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

type Props = { name: string; price: number; image: string };

export default function ProductCard({ name, price, image }: Props) {
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [loaded, setLoaded] = useState(false);
  const [sent, setSent] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const total = `Rp${(price * qty).toLocaleString("id-ID")}`;
  const text = `Halo Velnoir, saya mau pre-order ${name}, ukuran ${size}, jumlah ${qty}, total ${total}.`;
  const link = `https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}?text=${encodeURIComponent(text)}`;

  useEffect(() => {
    if (img.current?.complete && img.current.naturalWidth > 0) setLoaded(true);
  }, []);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 3000);
    return () => clearTimeout(timer);
  }, [sent]);

  function tilt(e: React.PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    e.currentTarget.style.transform = `perspective(800px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  }

  return (
    <div>
      <button
        onClick={() => dialog.current?.showModal()}
        onPointerMove={tilt}
        onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
        aria-label={`Lihat ${name}`}
        className={`block aspect-[4/5] w-full overflow-hidden transition-transform duration-200 ${loaded ? "" : "skeleton"}`}
      >
        <img ref={img} src={image} alt={name} onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : "opacity-0"}`} />
      </button>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} data-lenis-prevent className="m-auto bg-transparent backdrop:bg-black/90">
        <img src={image} alt={name} className="max-h-[90svh]" />
      </dialog>

      <h3 className="mt-3 font-serif text-xl">{name}</h3>
      <p className="overflow-hidden font-mono text-sm text-muted">
        <span key={total} className="pop">{total}</span>
      </p>

      <div className="my-3 flex flex-wrap gap-2 font-mono text-xs">
        {["S", "M", "L", "XL"].map((s) => (
          <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
            className={`press h-9 w-9 rounded-full border ${size === s ? "border-accent bg-accent text-deep" : "border-line"}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="mb-3 flex items-center gap-3 font-mono text-sm">
        <button aria-label="Kurangi" onClick={() => setQty(Math.max(1, qty - 1))} className="press h-9 w-9 rounded-full border border-line">−</button>
        <span key={qty} className="pop">{qty}</span>
        <button aria-label="Tambah" onClick={() => setQty(Math.min(10, qty + 1))} className="press h-9 w-9 rounded-full border border-line">+</button>
      </div>

      <a href={link} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)}
        className="press flex items-center justify-center gap-2 rounded-full bg-accent py-3 font-mono text-xs uppercase text-deep">
        <span key={String(sent)} className="pop">{sent ? "Opening WhatsApp" : "Pre-order"}</span>
        {sent ? <Check size={16} className="pop" /> : <ArrowUpRight size={16} />}
      </a>

      <div role="status" className={`pointer-events-none fixed bottom-6 left-1/2 z-40 w-max max-w-[90vw] -translate-x-1/2 rounded-full border border-line bg-deep px-5 py-3 font-mono text-xs transition duration-300 ${sent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
        {sent ? "Send the message in WhatsApp to confirm your order." : ""}
      </div>
    </div>
  );
}