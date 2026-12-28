import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { buttonStyles } from "@/components/ui/button";
import { assetUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About us",
  description: "From a small woodworking workshop in 2014 to an online furniture store with AR previews: the story and values behind Home Decor Furniture.",
};

const FOUNDED = 2014;
const years = new Date().getFullYear() - FOUNDED;

const stats = [
  { value: `${years}`, label: "years of making furniture" },
  { value: "5", label: "rooms we make for" },
  { value: "4", label: "people in the core team" },
  { value: "24 h", label: "typical reply time" },
];

const values = [
  { title: "Uncompromising quality", text: "Superior materials and careful craftsmanship you can feel, built to last for years." },
  { title: "Customer dedication", text: "Your satisfaction is our foundation, from the first browse to delivery and beyond." },
  { title: "Sustainable innovation", text: "Classic design and modern ideas, with responsible sourcing and eco-friendly practices." },
];

const timeline = [
  { year: "2014", title: "The beginning", text: "A small workshop, fuelled by a love of woodworking and timeless design." },
  { year: "2017", title: "First showroom", text: "We opened our first store, met our community and grew the collection." },
  { year: "2020", title: "Going online", text: "Our online store brought Home Decor Furniture to homes across the country." },
  { year: "2025", title: "HomeSphere AR", text: "Customers can now place furniture in their own rooms before they buy." },
];

const team = [
  { name: "Smit Chavda", role: "Founder & CEO", text: "Leads the company's vision and product curation." },
  { name: "Krish Kuvrani", role: "Creative Director", text: "Shapes our look and discovers new design ideas." },
  { name: "Vairag Shah", role: "Operations Manager", text: "Gets every piece from workshop to home with care." },
  { name: "Kush Ranpura", role: "Web Developer", text: "Builds the digital home for our furniture." },
];

const story =
  "We blend time-tested craftsmanship with modern design to make pieces that last. From a small family workshop to a trusted name, our promise has stayed the same: help you create a home you love, one piece at a time. We source responsibly, build with care and deliver with attention to every detail.";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="Crafting stories, building homes"
        description="Furniture is not just about filling a space. It is about creating a place that feels like you."
        crumbs={[{ label: "About" }]}
      />

      <section className="container-page">
        <div className="relative aspect-[4/3] overflow-hidden rounded bg-surface-2 sm:aspect-[21/9]">
          <Image
            src={assetUrl("image/rooms/living.svg")!}
            alt="Illustrated living room with a linen sofa, black marble coffee table and travertine side table"
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="container-page mt-12">
        <dl className="grid grid-cols-2 gap-y-8 border-y border-line py-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-2 sm:px-6 lg:border-l lg:border-line lg:first:border-l-0">
              {/* dt comes first in the markup; flex-col-reverse shows the number on top. */}
              <dt className="mt-1 text-[0.9375rem] text-muted">{s.label}</dt>
              <dd className="font-display text-5xl text-teak">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-page mt-20 grid gap-8 lg:mt-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <h2 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08]">Timeless craft, made for the way you live now.</h2>
        <p className="text-xl leading-relaxed text-ink/85 sm:text-[1.375rem]">{story}</p>
      </section>

      <section className="container-page mt-20 lg:mt-28">
        <h2 className="text-[clamp(2rem,3.4vw,2.75rem)]">Three promises</h2>
        <ul className="mt-9 grid gap-8 md:grid-cols-3">
          {values.map(({ title, text }) => (
            <li key={title} className="border-t-2 border-teak pt-4">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20 lg:mt-28">
        <h2 className="text-[clamp(2rem,3.4vw,2.75rem)]">{years} years in four steps</h2>
        <ol className="mt-9 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {timeline.map((step) => (
            <li key={step.year}>
              <p className="font-display text-3xl text-teak">{step.year}</p>
              <h3 className="mt-2 font-semibold">{step.title}</h3>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page mt-20 lg:mt-28">
        <h2 className="text-[clamp(2rem,3.4vw,2.75rem)]">The people behind the craft</h2>
        <ul className="mt-9 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <li key={person.name}>
              <span aria-hidden className="grid size-14 place-items-center rounded bg-indigo font-display text-xl text-on-indigo">
                {person.name.split(" ").map((p) => p[0]).join("")}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{person.name}</h3>
              <p className="text-[0.9375rem] font-semibold text-teak">{person.role}</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{person.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-20 lg:mt-28">
        <div className="rounded bg-indigo px-8 py-14 text-on-indigo sm:px-14">
          <h2 className="max-w-xl text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08]">See the furniture in person.</h2>
          <p className="mt-4 max-w-md text-lg text-on-indigo/80">
            Visit our showroom in Ahmedabad, or browse online and place any piece in your room first.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className={buttonStyles({ variant: "inverse", size: "lg" })}>
              Shop the collection
            </Link>
            <Link href="/contact" className={buttonStyles({ variant: "outline", size: "lg", className: "border-on-indigo text-on-indigo hover:bg-on-indigo/10" })}>
              Find the showroom
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
