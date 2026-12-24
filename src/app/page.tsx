import Hero from "@/components/Hero";
import Ethos from "@/components/Ethos";
import Articles from "@/components/Articles";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <main>
        <section id="opening" className="flex h-svh items-end justify-center bg-deep pb-8">
          <p className="font-mono text-xs uppercase text-muted"></p>
        </section>
        <Hero />
        <Ethos />
        <Articles />
        <section id="shop" className="px-5 py-24 md:px-8">
          <h2 className="mb-10 font-serif text-4xl font-semibold uppercase md:text-6xl">
            <Reveal>Drop <em className="font-normal">#02</em></Reveal>
          </h2>
          <div className="mx-auto grid max-w-4xl gap-x-6 gap-y-12 sm:grid-cols-2">
            {products.map((p) => <ProductCard key={p.name} {...p} />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}