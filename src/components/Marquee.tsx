const items = Array(8).fill("Velnoir Vol. 02 ✦ Pre-order open ✦ Small batch ✦");

export default function Marquee() {
  return (
    <div aria-hidden className="relative z-10 -rotate-2 overflow-hidden bg-accent py-3 text-deep">
      <div className="marquee font-serif text-2xl uppercase">
        {items.map((t, i) => <span key={i} className="whitespace-nowrap pr-4">{t}</span>)}
      </div>
    </div>
  );
}