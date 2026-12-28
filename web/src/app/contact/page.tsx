import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { OpeningHours } from "@/components/contact/opening-hours";
import { getFaq, getSettings } from "@/lib/data/content";
import { assetUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Questions about an order, custom furniture or choosing the right piece? Send us a message or call our team in Ahmedabad.",
};

const steps = [
  "You send the message from this page.",
  "Someone from our team in Ahmedabad reads it.",
  "We reply by email, usually within one working day.",
];

export default async function ContactPage() {
  const [settings, faq] = await Promise.all([getSettings(), getFaq()]);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`;
  const whatsapp = settings.whatsapp.replace(/[^0-9]/g, "");
  const directory = [
    { label: "Call", value: settings.phone, href: `tel:${settings.phone.replace(/\s/g, "")}`, note: "Monday to Saturday, during showroom hours" },
    ...(whatsapp ? [{ label: "WhatsApp", value: settings.whatsapp, href: `https://wa.me/${whatsapp}`, note: "Send photos of your room" }] : []),
    { label: "Email", value: settings.email, href: `mailto:${settings.email}`, note: "Replies within one working day" },
  ];
  const questions = faq.flatMap((g) => g.items).slice(0, 4);

  return (
    <>
      {/* 1. Reach us: a directory on cotton, the showroom on indigo with a picture of it. */}
      <section className="border-b border-line lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="px-5 pt-10 pb-12 sm:px-8 sm:pt-14 lg:pr-14 lg:pb-16 lg:pl-[max(4rem,calc((100vw-84rem)/2+4rem))]">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-muted">
              <li><Link href="/" className="hover:text-ink hover:underline">Home</Link></li>
              <li aria-hidden className="text-line">/</li>
              <li aria-current="page" className="text-ink">Contact</li>
            </ol>
          </nav>
          <h1 className="mt-6 max-w-[14ch] text-[clamp(2.5rem,5vw,4rem)] leading-[1.04]">Talk to the workshop.</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            About an order, a custom piece, or whether something will fit your room. A real person answers.
          </p>

          <dl className="mt-10 divide-y divide-line border-y border-line">
            {directory.map((row) => (
              <div key={row.label} className="grid gap-1 py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
                <dt className="pt-1.5 text-[0.9375rem] font-semibold text-teak">{row.label}</dt>
                <dd>
                  <a
                    href={row.href}
                    {...(row.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] [overflow-wrap:anywhere] hover:text-accent hover:underline hover:decoration-1 hover:underline-offset-4"
                  >
                    {row.value.includes("@") ? (
                      <>
                        {row.value.split("@")[0]}@<wbr />
                        {row.value.split("@").slice(1).join("@")}
                      </>
                    ) : (
                      row.value
                    )}
                  </a>
                  <p className="mt-1 text-sm text-muted">{row.note}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col bg-indigo text-on-indigo">
          <div className="relative aspect-[16/9] lg:aspect-auto lg:flex-1">
            <Image
              src={assetUrl("image/rooms/dining.svg")!}
              alt="Illustration of our showroom: a teak dining table and chairs in front of a jaali screen"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="grid gap-8 px-6 pt-8 pb-10 sm:grid-cols-2 sm:px-10 lg:pr-[max(2.5rem,calc((100vw-84rem)/2+4rem))]">
            <div>
              <h2 className="text-2xl">The showroom</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-on-indigo/80">{settings.address}</p>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[0.9375rem] font-semibold underline underline-offset-4 hover:decoration-2">
                Get directions
              </a>
            </div>
            <OpeningHours />
          </div>
        </div>
      </section>

      {/* 2. The message form, with what happens after it is sent. */}
      <section className="container-page mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16" aria-labelledby="message-heading">
        <div>
          <h2 id="message-heading" className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08]">Send us a message</h2>
          <p className="mt-3 text-muted">The more you tell us about the room or the order, the better we can help.</p>
          <ol className="mt-8 space-y-4">
            {steps.map((step, i) => (
              <li key={step} className="grid grid-cols-[2rem_1fr] text-[0.9375rem]">
                <span className="font-display text-xl leading-none text-teak">{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded border border-line bg-surface p-6 sm:p-10">
          <ContactForm />
        </div>
      </section>

      {/* 3. Questions people ask most, straight from the FAQ. */}
      {questions.length > 0 && (
        <section className="container-page mt-16 lg:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[clamp(2rem,3.4vw,2.75rem)]">Asked often</h2>
            <Link href="/faq" className="text-[0.9375rem] font-semibold text-accent underline underline-offset-4 hover:decoration-2">
              All questions and answers
            </Link>
          </div>
          <div className="mt-6 border-t border-line">
            {questions.map((item) => (
              <details key={item.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="text-2xl leading-none font-normal text-teak transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pb-6 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
