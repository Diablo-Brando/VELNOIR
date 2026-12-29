import Hero from "@/components/Hero";
import Ethos from "@/components/Ethos";
import Articles from "@/components/Articles";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";
import Marquee from "@/components/Marquee";
import OpeningBg from "@/components/OpeningBg";
import OpeningSink from "@/components/OpeningSink";

export default function Home() {
  return (
    <>
      <main>
        <OpeningSink><OpeningBg /></OpeningSink>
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