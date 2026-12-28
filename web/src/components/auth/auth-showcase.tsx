import Image from "next/image";
import { LogoMark } from "@/components/layout/logo-mark";
import { assetUrl } from "@/lib/utils";

const reasons = [
  "Save pieces and come back to them later",
  "Follow every order from the workshop to your door",
  "Review the furniture you bought",
];

/** The left half of the sign-in and sign-up pages: an indigo panel with what an account is for. */
export function AuthShowcase() {
  return (
    <div className="flex h-full min-h-[34rem] flex-col overflow-hidden rounded bg-indigo text-on-indigo">
      <div className="p-8 xl:p-10">
        <div className="flex items-center gap-3">
          <LogoMark tone="cotton" className="size-9" />
          <span className="font-display text-xl">Home Decor</span>
        </div>
        <p className="mt-10 max-w-md font-display text-3xl leading-tight xl:text-4xl">
          Your account keeps your saved pieces and orders in one place.
        </p>
        <ul className="mt-6 space-y-2 text-on-indigo/80">
          {reasons.map((r) => (
            <li key={r} className="flex gap-3">
              <span aria-hidden className="mt-2.5 h-0.5 w-3 shrink-0 bg-on-indigo/60" />
              {r}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative mt-auto aspect-[16/9]">
        <Image src={assetUrl("image/rooms/lounge.svg")!} alt="" fill sizes="(min-width: 1024px) 45vw, 0px" className="object-cover" />
      </div>
    </div>
  );
}
