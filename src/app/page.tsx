import Hero from "@/components/Hero";
import Ethos from "@/components/Ethos";
import Articles from "@/components/Articles";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <>
      <main>
        <section id="opening" className="flex h-svh items-end justify-center bg-deep pb-8">
          <p className="font-mono text-xs uppercase text-muted">Scroll to enter</p>
        </section>
        <Hero />
        <Ethos />
        <Articles />
        <section id="shop" className="px-5 py-24 md:px-8">
          <h2 className="mb-10 font-serif text-4xl font-semibold uppercase md:text-6xl">
            Drop <em className="font-normal">#02</em>
          </h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p.name} {...p} />)}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}