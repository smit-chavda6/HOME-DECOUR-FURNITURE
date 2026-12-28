"use client";

import { useActionState, useState } from "react";
import {
  CalendarDays,
  Eye,
  Heading1,
  Link2,
  Mail,
  MapPin,
  Megaphone,
  MousePointerClick,
  Phone,
  Share2,
  Store,
  X,
} from "lucide-react";
import { Field, FormMessage, Input, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { cn } from "@/lib/utils";
import type { FormState } from "@/lib/validation";

export type BlockField = {
  name: string;
  label: string;
  type?: "text" | "textarea" | "email" | "url" | "date" | "checkbox";
  hint?: string;
  placeholder?: string;
  optional?: boolean;
  /** Take the full width of the two-column grid. */
  wide?: boolean;
  maxLength?: number;
};

const ICONS = {
  store: Store,
  phone: Phone,
  share: Share2,
  headline: Heading1,
  buttons: MousePointerClick,
  megaphone: Megaphone,
  calendar: CalendarDays,
} as const;

export type BlockSection = {
  title?: string;
  description?: string;
  icon?: keyof typeof ICONS;
  fields: BlockField[];
};

type Values = Record<string, string | boolean>;

/* ----------------------------------------------------------- previews --- */

function HomePreview({ v }: { v: Values }) {
  const headline = [v.line1, v.line2, v.line3].map((x) => String(x ?? "").trim()).filter(Boolean).join(" ") || "Your headline";
  return (
    <div className="grid grid-cols-[1fr_1.1fr] overflow-hidden rounded border border-line bg-[#eeeae0] text-[#14161c]">
      <div className="min-w-0 p-4">
        <p className="font-display text-[1.15rem] leading-[1.05]">{/[.!?]$/.test(headline) ? headline : `${headline}.`}</p>
        {v.sentence && <p className="mt-2 line-clamp-3 text-[0.6rem] leading-relaxed text-[#5a5b60]">{String(v.sentence)}</p>}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-sm bg-[#1e2b5c] px-2.5 py-1 text-[0.55rem] font-semibold text-[#eeeae0]">{String(v.primaryLabel || "Button")}</span>
          {v.secondaryLabel && (
            <span className="rounded-sm border border-[#1e2b5c] px-2.5 py-1 text-[0.55rem] font-semibold text-[#1e2b5c]">{String(v.secondaryLabel)}</span>
          )}
        </div>
      </div>
      <div className="bg-[#1e2b5c]">
        <svg viewBox="0 0 120 100" className="size-full" aria-hidden>
          <g stroke="#eeeae0" strokeWidth="0.8" fill="none" strokeOpacity="0.8">
            <path d="M0 72H120" />
            <rect x="70" y="16" width="30" height="34" />
            <path d="M85 16v34M70 33h30" />
          </g>
          <rect x="24" y="58" width="60" height="12" rx="3" fill="#7a4a26" />
          <rect x="28" y="49" width="52" height="12" rx="4" fill="#8b5a33" />
          <path d="M24 80H84" stroke="#eeeae0" strokeWidth="0.8" />
          <rect x="44" y="76" width="20" height="8" rx="4" fill="#eeeae0" />
        </svg>
      </div>
    </div>
  );
}

function BannerPreview({ v }: { v: Values }) {
  const on = Boolean(v.enabled) && String(v.text ?? "").trim();
  return (
    <div className="overflow-hidden rounded border border-line">
      {on ? (
        <div className="relative flex items-center justify-center gap-2 bg-[#1e2b5c] px-8 py-2 text-center text-xs text-[#eeeae0]">
          <span className="truncate">{String(v.text)}</span>
          {v.href && <span className="shrink-0 font-semibold underline underline-offset-2">{String(v.linkLabel || "Learn more")}</span>}
          <X className="absolute right-2 size-3 opacity-70" />
        </div>
      ) : (
        <div className="bg-surface-2 px-4 py-2 text-center text-xs text-muted">The bar is off: nothing shows above the header.</div>
      )}
      <div className="flex items-center justify-between border-b border-[#d4cec0] bg-[#eeeae0] px-4 py-3 text-[#14161c]">
        <span className="font-display text-[0.8rem]">Home Decor</span>
        <span className="flex gap-3 text-[0.55rem] text-[#33353c]">
          <span>Sofas</span>
          <span>Chairs</span>
          <span>Tables</span>
        </span>
      </div>
      <div className="grid h-16 grid-cols-2">
        <div className="bg-[#eeeae0]" />
        <div className="bg-[#1e2b5c]" />
      </div>
      {(v.startsAt || v.endsAt) && (
        <p className="flex items-center gap-1.5 bg-surface px-4 py-2 text-[0.68rem] text-muted">
          <CalendarDays className="size-3" />
          Shows {v.startsAt ? `from ${String(v.startsAt)}` : ""} {v.endsAt ? `until ${String(v.endsAt)}` : "until switched off"}
        </p>
      )}
    </div>
  );
}

function SettingsPreview({ v }: { v: Values }) {
  const social = ["instagram", "facebook", "youtube", "pinterest"].filter((k) => v[k]);
  return (
    <div className="overflow-hidden rounded border border-[#d4cec0] bg-[#f7f4ec] p-5 text-[#14161c]">
      <p className="font-display text-lg">
        {String(v.name || "Store name")}
      </p>
      {v.tagline && <p className="mt-1 text-[0.68rem] text-[#5a5b60]">{String(v.tagline)}</p>}
      <ul className="mt-4 space-y-2 text-xs text-[#33353c]">
        <li className="flex items-start gap-2">
          <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#7a4a26]" />
          {String(v.address || "Address")}
        </li>
        <li className="flex items-center gap-2">
          <Phone className="size-3.5 shrink-0 text-[#7a4a26]" />
          {String(v.phone || "Phone")}
        </li>
        <li className="flex items-center gap-2 break-all">
          <Mail className="size-3.5 shrink-0 text-[#7a4a26]" />
          {String(v.email || "Email")}
        </li>
      </ul>
      {(social.length > 0 || v.whatsapp) && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {[...social, ...(v.whatsapp ? ["whatsapp"] : [])].map((s) => (
            <span key={s} className="rounded-sm px-0 py-0.5 text-[0.6rem] font-semibold text-[#1e2b5c] capitalize">
              {s}
            </span>
          ))}
        </div>
      )}
      <p className="mt-5 border-t border-[#d4cec0] pt-3 text-[0.6rem] text-[#5a5b60]">© 2026 {String(v.name || "Store name")}</p>
    </div>
  );
}

const PREVIEWS = { home: HomePreview, banner: BannerPreview, settings: SettingsPreview } as const;
const PREVIEW_TEXT = {
  home: "The top of the shop's home page.",
  banner: "The strip above the shop's header.",
  settings: "The shop's footer and contact details.",
};

/* -------------------------------------------------------------- form --- */

/**
 * Editor for one block of website content: sections of fields in cards,
 * a live preview of how the shop will look, and a floating Save bar.
 */
export function BlockForm({
  action,
  sections,
  values,
  preview,
  submitLabel = "Save changes",
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  sections: BlockSection[];
  values: Values;
  preview?: keyof typeof PREVIEWS;
  submitLabel?: string;
}) {
  const [state, formAction] = useActionState(action, {} as FormState);
  const e = state.errors ?? {};
  const text = (name: string) => state.values?.[name] ?? String(values[name] ?? "");
  const checked = (name: string) => (state.values ? state.values[name] === "on" : Boolean(values[name]));
  const [live, setLive] = useState<Values>(values);
  const Preview = preview ? PREVIEWS[preview] : null;

  return (
    <form
      action={formAction}
      noValidate
      onInput={(ev) => {
        const t = ev.target as HTMLInputElement;
        if (!t.name) return;
        setLive((p) => ({ ...p, [t.name]: t.type === "checkbox" ? t.checked : t.value }));
      }}
      className={cn("grid gap-6", Preview && "xl:grid-cols-[minmax(0,1fr)_24rem]")}
    >
      <div className="min-w-0 space-y-6">
        {sections.map((section, i) => {
          const Icon = section.icon ? ICONS[section.icon] : null;
          return (
            <section key={section.title ?? i} className="rounded-card bg-surface p-5 border border-line sm:p-6">
              {section.title && (
                <div className="mb-5 flex items-start gap-3">
                  {Icon && (
                    <span className="grid size-9 shrink-0 place-items-center rounded bg-accent-soft text-accent">
                      <Icon className="size-4" aria-hidden />
                    </span>
                  )}
                  <div>
                    <h2 className="font-display text-lg font-semibold tracking-tight">{section.title}</h2>
                    {section.description && <p className="mt-0.5 text-sm text-muted">{section.description}</p>}
                  </div>
                </div>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                {section.fields.map((f) =>
                  f.type === "checkbox" ? (
                    <label
                      key={f.name}
                      className="flex cursor-pointer items-center gap-3 rounded border border-line bg-[var(--field)] px-4 py-3.5 text-sm font-medium transition has-[:checked]:border-accent/50 has-[:checked]:bg-accent/10 sm:col-span-2"
                    >
                      <input type="checkbox" name={f.name} defaultChecked={checked(f.name)} className="size-4 accent-[var(--accent)]" />
                      <span>
                        {f.label}
                        {f.hint && <span className="block text-xs font-normal text-muted">{f.hint}</span>}
                      </span>
                    </label>
                  ) : (
                    <Field
                      key={f.name}
                      label={f.label}
                      htmlFor={f.name}
                      error={e[f.name]}
                      hint={f.hint}
                      optional={f.optional}
                      className={cn((f.wide || f.type === "textarea") && "sm:col-span-2")}
                    >
                      {f.type === "textarea" ? (
                        <Textarea
                          id={f.name}
                          name={f.name}
                          defaultValue={text(f.name)}
                          error={e[f.name]}
                          maxLength={f.maxLength}
                          placeholder={f.placeholder}
                          className="min-h-24"
                        />
                      ) : (
                        <div className="relative">
                          {f.type === "url" && (
                            <Link2 className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
                          )}
                          <Input
                            id={f.name}
                            name={f.name}
                            type={f.type === "url" ? "text" : (f.type ?? "text")}
                            inputMode={f.type === "url" ? "url" : undefined}
                            defaultValue={text(f.name)}
                            error={e[f.name]}
                            maxLength={f.maxLength}
                            placeholder={f.placeholder}
                            className={cn(f.type === "url" && "pl-10")}
                          />
                        </div>
                      )}
                    </Field>
                  ),
                )}
              </div>
            </section>
          );
        })}

        <div className="glass sticky bottom-3 z-10 !bg-surface-solid/90 shadow-[var(--shadow-lift)] flex flex-wrap items-center gap-3 rounded p-2 pl-2">
          <SubmitButton size="lg" pendingText="Saving…">
            {submitLabel}
          </SubmitButton>
          <div className="min-w-0 flex-1">
            <FormMessage ok={state.ok}>{state.message}</FormMessage>
          </div>
        </div>
      </div>

      {Preview && preview && (
        <aside className="xl:sticky xl:top-24 xl:self-start">
          <p className="eyebrow mb-3 flex items-center gap-2">
            <Eye className="size-3.5" aria-hidden />
            Live preview
          </p>
          <Preview v={live} />
          <p className="mt-3 text-xs text-muted">{PREVIEW_TEXT[preview]} Updates as you type; the shop changes only when you save.</p>
        </aside>
      )}
    </form>
  );
}
