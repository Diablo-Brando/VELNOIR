"use client";

import { useRef, useState } from "react";

type Props = { name: string; price: number; image: string };

export default function ProductCard({ name, price, image }: Props) {
  const [size, setSize] = useState("M");
  const dialog = useRef<HTMLDialogElement>(null);
  const rupiah = `Rp${price.toLocaleString("id-ID")}`;
  const text = `Halo Velnoir, saya mau pre-order ${name}, ukuran ${size}, harga ${rupiah}.`;
  const link = `https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}?text=${encodeURIComponent(text)}`;

  return (
    <div className="group">
      <button onClick={() => dialog.current?.showModal()} aria-label={`Lihat ${name}`} className="block w-full overflow-hidden">
        <img src={image} alt={name} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
      </button>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} data-lenis-prevent className="m-auto bg-transparent backdrop:bg-black/90">
        <img src={image} alt={name} className="max-h-[90svh]" />
      </dialog>
      <h3 className="mt-3 font-serif text-xl">{name}</h3>
      <p className="font-mono text-sm text-muted">{rupiah}</p>
      <div className="my-3 flex gap-2 font-mono text-xs">
        {["S", "M", "L", "XL"].map((s) => (
          <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
            className={`h-9 w-9 rounded-full border ${size === s ? "border-accent bg-accent text-deep" : "border-line"}`}>
            {s}
          </button>
        ))}
      </div>
      <a href={link} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-accent py-3 text-center font-mono text-xs uppercase text-deep">
        Pre-order via WhatsApp
      </a>
    </div>
  );
}