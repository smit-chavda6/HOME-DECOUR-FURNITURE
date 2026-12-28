import Image from "next/image";
import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { assetUrl } from "@/lib/utils";

/** These really happen in this order on the AR page, so they are numbered. */
const steps = [
  { title: "Open a piece on your phone", text: "Any piece marked “Place it in your room” works." },
  { title: "Point the camera at your floor", text: "The piece appears at its real size, where you tap." },
  { title: "Move it, turn it, then decide", text: "Add a chair and a table beside it, and save a photo to share." },
];

/** How the AR room works, beside a drawn living room. */
export function ArFeature() {
  return (
    <section className="container-page mt-20 lg:mt-28">
      <div className="grid overflow-hidden rounded border border-line bg-surface lg:grid-cols-2">
        <div className="px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
          <h2 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.08]">Not sure it fits? Put it in your room first.</h2>
          <ol className="mt-9 space-y-6">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3">
                <span className="font-display text-2xl leading-none text-teak">{i + 1}</span>
                <span>
                  <span className="block font-semibold">{step.title}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/ar/live" className={buttonStyles({ size: "lg" })}>
              Open the AR room
            </Link>
            <Link href="/ar" className={buttonStyles({ variant: "outline", size: "lg" })}>
              See pieces you can place
            </Link>
          </div>
        </div>
        <div className="relative min-h-72 bg-surface-2">
          <Image
            src={assetUrl("image/rooms/living.svg")!}
            alt="Illustrated living room with a sofa, a side table and a floor lamp"
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
