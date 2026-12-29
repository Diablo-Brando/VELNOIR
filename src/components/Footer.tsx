import Reveal from "@/components/Reveal";
import RollText from "@/components/RollText";

const waNumber = (process.env.NEXT_PUBLIC_WA_NUMBER ?? "").replace(/\D/g, "");
const waText = encodeURIComponent("Halo Velnoir, saya mau tanya soal produk.");
const waHref = waNumber ? `https://wa.me/${waNumber}?text=${waText}` : "#catalog";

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
          <div className="flex justify-center gap-5">
            <a href="#top" className="footer-link"><RollText text="Campaign" /></a>
            <a href="#article" className="footer-link"><RollText text="Articles" /></a>
            <a href="#catalog" className="footer-link"><RollText text="Catalog" /></a>
          </div>
          <p className="text-muted">© 2026 Velnoir. All rights reserved.</p>
          <div className="flex justify-center gap-5">
            <a href="https://www.instagram.com/velnoirwearrr.co/" target="_blank" rel="noopener noreferrer" className="footer-link">
              <RollText text="Instagram" />
            </a>
            <a href={waHref} target={waNumber ? "_blank" : undefined} rel={waNumber ? "noopener noreferrer" : undefined} className="footer-link">
              <RollText text="WhatsApp" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}