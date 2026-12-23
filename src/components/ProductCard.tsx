"use client";

import { useState } from "react";

type Props = { name: string; price: number; image: string };

export default function ProductCard({ name, price, image }: Props) {
  const [size, setSize] = useState("M");
  const rupiah = `Rp${price.toLocaleString("id-ID")}`;
  const text = `Halo Velnoir, saya mau order ${name}, ukuran ${size}, harga ${rupiah}.`;
  const link = `https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}?text=${encodeURIComponent(text)}`;

  return (
    <div className="group">
      <div className="overflow-hidden">
        <img src={image} alt={name} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105" />
      </div>
      <h3 className="mt-3 font-semibold">{name}</h3>
      <p className="text-muted">{rupiah}</p>
      <div className="my-3 flex gap-2">
        {["S", "M", "L", "XL"].map((s) => (
          <button key={s} onClick={() => setSize(s)} aria-pressed={size === s}
            className={`h-9 w-9 border text-sm ${size === s ? "border-text bg-text text-bg" : "border-line"}`}>
            {s}
          </button>
        ))}
      </div>
      <a href={link} target="_blank" rel="noopener noreferrer" className="block bg-accent py-3 text-center text-sm font-semibold">
        Order via WhatsApp
      </a>
    </div>
  );
}