import { ExternalLink, LogOut } from "lucide-react";
import { BrandMark, BrandName } from "@/components/panel/brand";
import { SideNav } from "@/components/panel/side-nav";
import { Avatar } from "@/components/panel/ui";
import { logoutAction } from "@/lib/actions/auth";
import { requireAdmin } from "@/lib/auth";
import { shopUrl } from "@/lib/utils";

/** Frame for every signed-in page: indigo sidebar, a quiet top bar, then the page on cotton. */
export default async function PanelLayout({ children }: LayoutProps<"/">) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="z-20 bg-accent text-accent-ink lg:sticky lg:top-0 lg:h-svh">
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 px-4 py-4 lg:px-5 lg:pt-6 lg:pb-6">
            <BrandMark tone="cotton" className="size-9" />
            <BrandName />
          </div>
          <SideNav />
          <div className="mt-auto hidden border-t border-accent-ink/15 p-4 lg:block">
            <a
              href={shopUrl("/")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded px-3 py-2.5 text-[0.9375rem] text-accent-ink/85 transition-colors hover:bg-accent-ink/10 hover:text-accent-ink"
            >
              View the shop
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 border-b border-line bg-bg">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
            <p className="flex items-center gap-2 text-sm font-medium text-ink-2">
              <span className="size-2 rounded-full bg-sage" aria-hidden />
              The shop is open
            </p>
            <div className="flex items-center gap-3">
              <span className="hidden text-right leading-tight sm:block">
                <span className="block text-sm font-medium">{admin.name}</span>
                <span className="block text-xs text-muted">@{admin.username}</span>
              </span>
              <Avatar name={admin.name} className="size-9 ring-0" />
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="inline-flex h-9 items-center gap-2 rounded border-[1.5px] border-line px-3 text-sm font-semibold text-ink-2 transition-colors hover:border-ink hover:text-ink"
                >
                  <LogOut className="size-4" aria-hidden />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </form>
            </div>
          </div>
        </header>
        <main className="rise mx-auto max-w-[96rem] px-4 py-8 sm:px-8 sm:py-10">{children}</main>
      </div>
    </div>
  );
}
