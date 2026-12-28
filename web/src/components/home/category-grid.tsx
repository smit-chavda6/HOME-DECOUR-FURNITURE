import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/home/section-heading";
import { categories } from "@/lib/site";
import { assetUrl } from "@/lib/utils";

/** The five rooms of the catalogue, as one even row of tiles with counts. */
export function CategoryGrid({ counts }: { counts: Record<string, number> }) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <section className="container-page mt-20 lg:mt-28">
      <SectionHeading
        title="Shop by room"
        action={{ label: total > 0 ? `See all ${total} pieces` : "See all furniture", href: "/shop" }}
      />

      <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
        {categories.map((category) => {
          const count = counts[category.slug];
          return (
            <li key={category.slug}>
              <Link href={`/shop?category=${category.slug}`} className="group block">
                <span className="relative block aspect-square overflow-hidden rounded bg-surface-2">
                  <Image
                    src={assetUrl(category.image)!}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 46vw"
                    className="object-cover"
                  />
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="font-display text-[1.375rem] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                    {category.label}
                  </span>
                  {count ? <span className="text-sm text-muted tabular-nums">{count}</span> : null}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
