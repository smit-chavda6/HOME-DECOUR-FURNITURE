import { SectionHeading } from "@/components/home/section-heading";
import { ProductCard } from "@/components/product/product-card";
import type { ProductSummary } from "@/lib/data/products";

/** Sideways-scrolling row of the newest pieces. */
export function NewArrivals({ products }: { products: ProductSummary[] }) {
  if (products.length === 0) return null;

  return (
    <section className="mt-20 lg:mt-28">
      <div className="container-page">
        <SectionHeading title="New from the workshop" action={{ label: "Shop the newest", href: "/shop?sort=newest" }} />
      </div>
      <ul
        className="no-scrollbar mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[max(1.25rem,calc((100vw-84rem)/2+4rem))] scroll-px-[max(1.25rem,calc((100vw-84rem)/2+4rem))] pb-4 lg:gap-7"
        aria-label="New pieces"
      >
        {products.map((product) => (
          <li key={product.id} className="w-[68vw] shrink-0 snap-start sm:w-72">
            <ProductCard product={product} sizes="(min-width: 640px) 18rem, 68vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
