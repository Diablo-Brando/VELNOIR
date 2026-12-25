import Reveal from "@/components/Reveal";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-bg to-band pt-32">
      <div className="relative bg-deep px-5 pb-8 pt-12 text-center">
        <div className="absolute -top-5 left-1/2 h-5 w-48 -translate-x-1/2 bg-deep [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)]" />
        <p className="font-mono text-xs uppercase">Velnoir® 2026</p>
        <p className="mt-4 font-serif text-4xl font-semibold uppercase md:text-6xl">
          <Reveal>Always in <em className="font-normal">silence.</em></Reveal>
        </p>
        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 font-mono text-xs uppercase md:flex-row md:justify-between">
          <div className="flex justify-center gap-4">
            <a href="#top">Campaign</a><a href="#studies">Studies</a><a href="#shop">Drop #02</a>
          </div>
          <p className="text-muted">© 2026 Velnoir. All rights reserved.</p>
          <div className="flex justify-center gap-4">
            <a href="https://instagram.com/usernamelo">Instagram</a>
            <a href={`https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER}`}>WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}