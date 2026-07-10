"use client";

import { type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import {
  Home,
  ArrowDownToLine,
  ArrowUpFromLine,
  Receipt,
  User,
  ShieldCheck,
  LifeBuoy,
  ChevronRight,
} from "lucide-react";
import { APP, MizuLogo, NordSternTag, SandboxBadge } from "./brand";

const NAV = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/buy", label: "Buy", icon: ArrowDownToLine },
  { href: "/sell", label: "Sell", icon: ArrowUpFromLine },
  { href: "/activity", label: "Activity", icon: Receipt },
  { href: "/profile", label: "Profile", icon: User },
];

function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-white lg:flex">
      <div className="flex h-16 items-center border-b border-line px-5">
        <MizuLogo />
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href === "/home" && pathname === "/overview");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand-50 text-brand-800"
                  : "text-muted hover:bg-surface hover:text-ink",
              )}
            >
              <Icon className={cn("size-[18px]", active ? "text-brand-700" : "text-subtle")} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Verify nudge */}
      <div className="px-3">
        <Link
          href="/verify"
          className="block rounded-mock border border-line bg-surface p-4 transition-colors hover:border-brand-200"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-ink">
            <ShieldCheck className="size-4 text-brand-700" /> Verify your identity
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            One quick check unlocks buying and selling.
          </p>
        </Link>
      </div>

      {/* Account footer */}
      <div className="m-3 mt-4 flex items-center gap-3 rounded-mock border border-line p-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-100 text-base">🐸</span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-ink">Your account</p>
          <p className="truncate text-xs text-subtle">{APP.account}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 px-5 pb-4 text-xs text-subtle">
        <span>Provisioned by</span>
        <NordSternTag className="text-[11px]" />
        <SandboxBadge className="ml-auto" />
      </div>
    </aside>
  );
}

/** Sticky top bar. `title` names the current page; `children` holds actions. */
export function Topbar({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-white/85 px-5 backdrop-blur sm:px-8">
      <h1 className="text-base font-semibold tracking-tight text-ink">{title}</h1>
      <div className="flex items-center gap-3">
        {children}
        <button
          className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:bg-surface hover:text-ink"
          aria-label="Help"
        >
          <LifeBuoy className="size-[18px]" />
        </button>
        <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-base" aria-hidden>
          🐸
        </span>
      </div>
    </header>
  );
}

/** Amber "Verify identity" pill for the top bar. */
export function VerifyPill() {
  return (
    <Link
      href="/verify"
      className="inline-flex items-center gap-1.5 rounded-pill bg-[#fef3c7] px-3 py-1.5 text-xs font-semibold text-[#b45309] transition-colors hover:bg-[#fde68a]"
    >
      Verify identity <ChevronRight className="size-3.5" />
    </Link>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
