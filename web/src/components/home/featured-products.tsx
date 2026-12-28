import { SectionHeading } from "@/components/home/section-heading";
import { ProductCard } from "@/components/product/product-card";
import type { ProductSummary } from "@/lib/data/products";

/** Four featured pieces in an even grid. */
export function FeaturedProducts({ products }: { products: ProductSummary[] }) {
  if (products.length === 0) return null;

  return (
    <section className="container-page mt-20 lg:mt-28">
      <SectionHeading title="Most loved" action={{ label: "Shop all furniture", href: "/shop" }} />
      <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-7">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product.id} product={product} sizes="(min-width: 1024px) 22vw, 46vw" />
        ))}
      </div>
    </section>
  );
}
