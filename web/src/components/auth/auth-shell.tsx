import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { AuthShowcase } from "./auth-showcase";
import { AuthTabs } from "./auth-tabs";

/** Someone already signed in has no use for the login page. */
async function RedirectIfSignedIn() {
  if (await getCurrentUser()) redirect("/account");
  return null;
}

type AuthShellProps = {
  mode: "login" | "register";
  title: React.ReactNode;
  description: string;
  children: React.ReactNode;
};

/**
 * Split layout shared by the login and register pages: an indigo panel on
 * one side, the form on the other.
 */
export function AuthShell({ mode, title, description, children }: AuthShellProps) {
  return (
    <div className="container-page grid gap-10 py-8 lg:min-h-[calc(100svh-6rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-10">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>

      <div className="hidden lg:block">
        <AuthShowcase />
      </div>

      <div className="mx-auto flex w-full max-w-md flex-col justify-center py-4">
        <div>
          {/* Tabs read ?next= from the URL, which is only known per request. */}
          <Suspense fallback={<div className="h-12 rounded bg-surface-2" />}>
            <AuthTabs mode={mode} />
          </Suspense>
        </div>

        <h1 className="mt-10 text-[clamp(2.25rem,4vw,3rem)] leading-[1.06]">
          {title}
        </h1>
        <p className="mt-3 text-lg text-muted">
          {description}
        </p>

        <div className="mt-9">
          {/* The forms read ?next= from the URL, which is only known per request. */}
          <Suspense fallback={<div className="h-80 animate-pulse rounded bg-surface-2" />}>
            {children}
          </Suspense>
        </div>

        <p className="mt-10 flex items-center justify-center gap-2 text-xs text-muted">
          <Lock className="size-3.5" aria-hidden />
          Passwords are hashed and never stored in plain text.
        </p>
      </div>
    </div>
  );
}
