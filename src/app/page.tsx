import Hero from "@/components/Hero";
import Articles from "@/components/Articles";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function Home() {
  return (
    <main>
      <Hero />
      <Articles />
      <section id="shop" className="px-6 py-24">
        <h2 className="mb-10 text-4xl font-black font-stretch-expanded md:text-6xl">The collection</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p.name} {...p} />)}
        </div>
      </section>
      <footer className="border-t border-line px-6 py-10 text-muted">© 2026 Velnoir</footer>
    </main>
  );
}