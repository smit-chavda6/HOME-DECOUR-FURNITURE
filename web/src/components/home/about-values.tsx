import Link from "next/link";

const facts = [
  { title: "Made in our workshop", text: "Every piece is built and finished by our own team in Ahmedabad." },
  { title: "Honest materials", text: "Solid wood, cane, cotton and leather, chosen to be used every day." },
  { title: "Delivered and set up", text: "We bring it in, assemble it and put it where you want it." },
];

/** A short note about the workshop, with three plain facts. */
export function AboutValues() {
  return (
    <section className="container-page mt-20 border-t border-line pt-14 lg:mt-28 lg:pt-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08]">From our workshop in Ahmedabad, since 2014.</h2>
          <Link
            href="/about"
            className="mt-6 inline-block text-[0.9375rem] font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
          >
            Read our story
          </Link>
        </div>
        <ul className="grid gap-8 sm:grid-cols-3">
          {facts.map((fact) => (
            <li key={fact.title} className="border-t-2 border-teak pt-4">
              <h3 className="font-semibold">{fact.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{fact.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
