import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Clock, History, ShieldCheck } from "lucide-react";
import { BrandMark, BrandName } from "@/components/panel/brand";
import { RoomDrawing } from "@/components/panel/room-drawing";
import { getCurrentAdmin } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await getCurrentAdmin()) redirect("/");

  return (
    <main className="grid min-h-svh bg-bg lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      {/* left: the brand and a drawn room on indigo */}
      <section className="hidden flex-col justify-between bg-accent p-10 text-accent-ink lg:flex xl:p-14">
        <div className="flex items-center gap-3">
          <BrandMark tone="cotton" className="size-9" />
          <BrandName />
        </div>
        <RoomDrawing tone="dark" className="w-full max-w-[40rem]" />
        <div className="max-w-md">
          <p className="font-display text-[2rem] leading-tight">Every room in the shop, in one place.</p>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-accent-ink/75">
            Products, orders, customers and every word on the website. Changes go live the moment you save.
          </p>
        </div>
      </section>

      {/* right: sign-in card */}
      <section className="grid place-items-center px-4 py-12">
        <div className="w-full max-w-sm">
          <div className="flex items-center gap-3 lg:hidden">
            <BrandMark className="size-9 text-ink" />
            <BrandName />
          </div>

          <div className="mt-8 rounded border border-line bg-surface p-6 sm:p-8 lg:mt-0">
            <h1 className="text-[2rem]">Welcome back</h1>
            <p className="mt-1 text-[0.9375rem] text-muted">Staff only. Sign in with your admin username.</p>
            <div className="mt-7">
              <LoginForm />
            </div>
          </div>

          <ul className="mt-6 space-y-2 text-xs text-muted">
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-teak" aria-hidden />
              Separate admin accounts, never shop customers
            </li>
            <li className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-teak" aria-hidden />
              Sessions end after 8 hours
            </li>
            <li className="flex items-center gap-2">
              <History className="size-4 shrink-0 text-teak" aria-hidden />
              Every sign-in and change is logged
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
