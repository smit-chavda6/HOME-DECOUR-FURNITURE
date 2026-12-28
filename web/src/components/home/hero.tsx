import Link from "next/link";
import type { HomeContent } from "@/lib/data/content";
import type { ProductSummary } from "@/lib/data/products";
import { buttonStyles } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { HeroRoom } from "./hero-room";

type HeroProps = {
  stats: { pieces: number; models: number; reviews: number; rating: number };
  /** Text edited in the admin panel (Home page). */
  content: HomeContent;
  featured: ProductSummary[];
};

/** The three headline lines from the admin panel, read as one sentence. */
function headline(content: HomeContent) {
  const text = [content.line1, content.line2, content.line3].map((s) => s.trim()).filter(Boolean).join(" ");
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

/**
 * Opening section. Left: the headline, one sentence and two actions on
 * cotton. Right: an indigo panel with a drawn room where the visitor can
 * slide a sofa along the wall and read the gaps in centimetres.
 */
export function Hero({ stats, content, featured }: HeroProps) {
  const sofa = featured.find((p) => p.category === "sofa") ?? featured[0];

  return (
    <section className="border-b border-line lg:grid lg:min-h-[min(46rem,calc(100svh-4.5rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div className="flex flex-col justify-between gap-12 px-5 pt-14 pb-12 sm:px-8 lg:py-20 lg:pr-14 lg:pl-[max(4rem,calc((100vw-84rem)/2+4rem))]">
        <div>
          <h1 className="max-w-[14ch] text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[1.02]">{headline(content)}</h1>
          {content.sentence && (
            <p className="mt-7 max-w-[30rem] text-lg leading-relaxed text-muted sm:text-[1.1875rem]">{content.sentence}</p>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={content.primaryHref} className={buttonStyles({ size: "lg" })}>
              {content.primaryLabel}
            </Link>
            {content.secondaryLabel && content.secondaryHref && (
              <Link href={content.secondaryHref} className={buttonStyles({ variant: "outline", size: "lg" })}>
                {content.secondaryLabel}
              </Link>
            )}
          </div>
        </div>

        <div className="space-y-2 text-[0.9375rem] text-muted">
          {stats.pieces > 0 && (
            <p>
              {stats.pieces} pieces in the catalogue
              {stats.models > 0 && <>, {stats.models} you can place in your room with your phone</>}.
            </p>
          )}
          {sofa && (
            <p>
              Featured sofa:{" "}
              <Link href={`/shop/${sofa.slug}`} className="font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2">
                {sofa.name}
              </Link>
              , {formatPrice(sofa.price)}.
            </p>
          )}
        </div>
      </div>

      <HeroRoom />
    </section>
  );
}
