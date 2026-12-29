"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Gallery from "@/components/Gallery";
import SizeChart from "@/components/SizeChart";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type Color = { name: string; hex: string; image: string; gallery?: string[] };
type Props = { name: string; originalPrice:number; price: number; colors: Color[]; sizeChart: string[][] };

export default function ProductCard({ name, originalPrice, price, colors, sizeChart }: Props) {
  const [color, setColor] = useState(colors[0]);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(false);
  const [galleryMounted, setGalleryMounted] = useState(false);

  const galleryImages = useMemo(
    () => [color.image, ...(color.gallery ?? [])],
    [color]
  );

  const total = `Rp${(price * qty).toLocaleString("id-ID")}`;
  const text = `Halo Velnoir, saya mau pre-order ${name} warna ${color.name}, ukuran ${size}, jumlah ${qty}, total ${total}.`;
  const link = buildWhatsAppUrl(text);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 3000);
    return () => clearTimeout(timer);
  }, [sent]);

  return (
    <div>
      <button onClick={() => { setGalleryMounted(true); setOpen(true); }}
        className="iphone relative block aspect-[4/5] w-full bg-band/50">
        {colors.map((c) => (
          <img key={c.name} src={c.image} alt={`${name} ${c.name}`} loading="lazy" decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105 ${c.name === color.name ? "opacity-100" : "pointer-events-none opacity-0"}`} />
        ))}
      </button>
      {galleryMounted && (
        <Gallery title={`${name} ${color.name}`} images={galleryImages} open={open} onClose={() => setOpen(false)} />
      )}

      <h3 className="mt-4 font-serif text-2xl">{name}</h3>
      <p className="flex flex-wrap items-center gap-2 text-sm">
        <s className="text-muted">Rp{(originalPrice * qty).toLocaleString("id-ID")}</s>
        <span key={total} className="pop text-lg font-bold">{total}</span>
        <span className="rounded-full bg-[#6D28D9] px-2 py-0.5 text-xs font-bold text-white">
          {Math.floor((1 - price / originalPrice) * 100)}% off
        </span>
      </p>

      <div className="mt-3 flex items-center gap-3">
        {colors.map((c) => (
          <button key={c.name} onClick={() => setColor(c)} aria-label={c.name} aria-pressed={c.name === color.name}
            style={{ backgroundColor: c.hex }}
            className={`press h-7 w-7 rounded-full border border-muted ${c.name === color.name ? "ring-2 ring-accent ring-offset-2 ring-offset-bg" : ""}`} />
        ))}
        <span className="font-mono text-xs text-muted">{color.name}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs" role="group" aria-label={`Pilih ukuran ${name}`}>
          {sizeChart.map(([s]) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={s === size}
              className={`press h-8 min-w-9 rounded-full border px-3 uppercase transition-colors ${
                s === size
                  ? "border-accent bg-accent font-bold text-white"
                  : "border-line text-text hover:border-accent"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <SizeChart title={name} rows={sizeChart} />
      </div>

      <div className="mb-3 mt-3 flex items-center gap-3 font-mono text-sm">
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