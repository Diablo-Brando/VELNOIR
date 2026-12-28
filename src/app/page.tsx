import Hero from "@/components/Hero";
import Ethos from "@/components/Ethos";
import Articles from "@/components/Articles";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";
import Marquee from "@/components/Marquee";
import Lightfall from "@/components/Lightfall";

export default function Home() {
  return (
    <>
      <main>
        <section id="opening" className="relative h-svh">
          <div aria-hidden className="absolute inset-0 [mask-image:linear-gradient(#000_85%,transparent_95%)]">
            <div className="pointer-events-none absolute inset-0 z-0">
              <Lightfall
                colors={["#a855f7"]}
                backgroundColor="#7c3aed"
                speed={0.3}
                streakCount={2}
                streakWidth={0.8}
                twinkle={1}
                backgroundGlow={0.1}
                headGlow={0.6}
                bloom={0.35}
                mouseInteraction={false}
                holdToWarp
                intro
                streakLength={1}
                density={0.6}
                glow={1}
                depth={0.5}
                zoom={3}
                mouseStrength={0.4}
                mouseRadius={0.4}
                lens={0.3}
                fade={0}
                lightMode={false}
              />
            </div>
          </div>
        </section>
        <div aria-hidden className="h-[3svh]" />
        <Hero />
        <Marquee />
        <Ethos />
        <Articles />
        <section id="catalog" className="light relative rounded-t-[2.5rem] px-5 pb-16 pt-20">
          <h2 className="mb-10 text-center font-serif text-6xl uppercase md:text-8xl">Our Catalog</h2>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
            {products.map((p) => <ProductCard key={p.name} {...p} />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}