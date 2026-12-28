"use client";

import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

/** Showroom hours in Ahmedabad (IST). Hours are 24h; null means closed. */
const HOURS: { label: string; days: number[]; open: number | null; close: number | null; text: string }[] = [
  { label: "Monday to Friday", days: [1, 2, 3, 4, 5], open: 9, close: 20, text: "9:00 AM – 8:00 PM" },
  { label: "Saturday", days: [6], open: 10, close: 18, text: "10:00 AM – 6:00 PM" },
  { label: "Sunday", days: [0], open: null, close: null, text: "Closed" },
];

/** Current day (0 = Sunday) and fractional hour in India, whatever the visitor's time zone. */
function nowInIndia() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: Number(get("hour")) + Number(get("minute")) / 60 };
}

function fmt(h: number) {
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1} ${suffix}`;
}

/** Live "open now" status and the week's hours, set for the indigo showroom panel. Neutral until hydrated. */
export function OpeningHours() {
  const hydrated = useHydrated();
  const now = hydrated ? nowInIndia() : null;
  const today = now ? HOURS.find((h) => h.days.includes(now.day)) : null;
  const open = !!(now && today?.open != null && now.hour >= today.open && now.hour < today.close!);

  let status = "Showroom hours";
  if (now && today) {
    if (open) status = `Open now, closes at ${fmt(today.close!)}`;
    else if (today.open != null && now.hour < today.open) status = `Closed now, opens at ${fmt(today.open)} today`;
    else status = "Closed now";
  }

  return (
    <div>
      <p className="flex items-center gap-2 font-semibold" aria-live="polite">
        <span aria-hidden className={cn("size-2 rounded-full", open ? "bg-[#8cc79a]" : "bg-on-indigo/40")} />
        {status}
      </p>
      <dl className="mt-3 divide-y divide-on-indigo/15 border-y border-on-indigo/15 text-[0.9375rem]">
        {HOURS.map((h) => {
          const isToday = !!now && h.days.includes(now.day);
          return (
            <div key={h.label} className="flex justify-between gap-4 py-2">
              <dt className={cn(isToday ? "font-semibold" : "text-on-indigo/75")}>
                {h.label}
                {isToday && <span className="ml-2 text-sm text-on-indigo/75">(today)</span>}
              </dt>
              <dd className={cn("tabular-nums", isToday && "font-semibold")}>{h.text}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
