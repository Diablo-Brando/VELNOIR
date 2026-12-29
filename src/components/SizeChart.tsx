"use client";

import { useRef } from "react";

export default function SizeChart({ title, rows }: { title: string; rows: string[][] }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button onClick={() => ref.current?.showModal()} className="text-xs underline underline-offset-4">Size chart</button>
      <dialog ref={ref} onClick={() => ref.current?.close()} data-lenis-prevent className="m-auto w-[min(90vw,24rem)] border border-line bg-bg p-6 text-text backdrop:bg-black/80">
        <p className="mb-4 font-serif text-2xl uppercase">{title}</p>
        <table className="w-full text-center text-sm">
          <thead><tr><th>Size</th><th>Lingkar Dada(cm)</th><th>Panjang Badan(cm)</th><th>Panjang Lengan(cm)</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className="py-2">{c}</td>)}</tr>)}</tbody>
        </table>
      </dialog>
    </>
  );
}