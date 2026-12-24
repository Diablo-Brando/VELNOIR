"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

type Color = { name: string; hex: string; image: string };
type Props = { name: string; price: number; colors: Color[] };

export default function ProductCard({ name, price, colors }: Props) {
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [sent, setSent] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const total = `Rp${(price * qty).toLocaleString("id-ID")}`;
  const text = `Halo Velnoir, saya mau pre-order ${name} warna ${color.name}, ukuran ${size}, jumlah ${qty}, total ${total}.`;
  const link = `https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}?text=${encodeURIComponent(text)}`;

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 3000);
    return () => clearTimeout(timer);
  }, [sent]);

  return (
    <div>
      <button onClick={() => dialog.current?.showModal()} aria-label={`Lihat ${name}`}
        className="skeleton relative block aspect-[4/5] w-full overflow-hidden">
        {colors.map((c) => (
          <img key={c.name} src={c.image} alt={`${name} ${c.name}`}
            className={`absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105 ${c.name === color.name ? "opacity-100" : "pointer-events-none opacity-0"}`} />
        ))}
      </button>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} data-lenis-prevent className="m-auto bg-transparent backdrop:bg-black/90">
        <img src={color.image} alt={`${name} ${color.name}`} className="max-h-[90svh]" />
      </dialog>

      <h3 className="mt-4 font-serif text-2xl">{name}</h3>
      <p className="overflow-hidden font-mono text-sm text-muted">
        <span key={total} className="pop">{total}</span>
      </p>

      <div className="mt-3 flex items-center gap-3">
        {colors.map((c) => (
          <button key={c.name} onClick={() => setColor(c)} aria-label={c.name} aria-pressed={c.name === color.name}
            style={{ backgroundColor: c.hex }}
            className={`press h-7 w-7 rounded-full border border-muted ${c.name === color.name ? "ring-2 ring-accent ring-offset-2 ring-offset-bg" : ""}`} />
        ))}
        <span className="font-mono text-xs text-muted">{color.name}</span>
      </div>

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

      <a href={link} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)} data-magnetic
        className="press flex items-center justify-center gap-2 rounded-full bg-accent py-4 font-mono text-xs uppercase text-deep">
        <span key={String(sent)} className="pop">{sent ? "Opening WhatsApp" : "Pre-order"}</span>
        {sent ? <Check size={16} /> : <ArrowUpRight size={16} />}
      </a>

      <div role="status" className={`pointer-events-none fixed bottom-6 left-1/2 z-40 w-max max-w-[90vw] -translate-x-1/2 rounded-full border border-line bg-deep px-5 py-3 font-mono text-xs transition duration-300 ${sent ? "opacity-100" : "translate-y-4 opacity-0"}`}>
        {sent ? "Send the message in WhatsApp to confirm your order." : ""}
      </div>
    </div>
  );
}