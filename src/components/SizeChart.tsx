"use client";

import { useRef } from "react";

const rows = [["S", "-", "-"], ["M", "-", "-"], ["L", "-", "-"], ["XL", "-", "-"]];

export default function SizeChart() {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button onClick={() => ref.current?.showModal()} className="press fill rounded-full border border-line px-6 py-3 uppercase">Size chart</button>
      <dialog ref={ref} onClick={() => ref.current?.close()} className="m-auto w-[min(90vw,24rem)] border border-line bg-bg p-6 text-text backdrop:bg-black/80">
        <table className="w-full text-center text-sm">
          <thead><tr><th>Size</th><th>Lebar (cm)</th><th>Panjang (cm)</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]} className="border-t border-line">{r.map((c, i) => <td key={i} className="py-2">{c}</td>)}</tr>)}</tbody>
        </table>
      </dialog>
    </>
  );
}