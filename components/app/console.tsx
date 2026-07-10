import Link from "next/link";
import { cn } from "@/lib/cn";
import { Grid, Bolt, Bank, Activity, Book, User, Bell, Search } from "@/components/ui/icons";
import { APP } from "./brand";

/* ------------------------------------------------------------------ *
 * Shared operator-console shell + card kit. One source of truth for the
 * dark rail, brand top bar, and soft floating-card system used across
 * every signed-in page (home, overview, buy, sell, activity, verify,
 * profile). Server-safe — pure CSS motion, no client hooks.
 * ------------------------------------------------------------------ */

export const EASE = "cubic-bezier(0.22,1,0.36,1)";
export const reveal = (delay: number): React.CSSProperties => ({
  animation: `console-reveal 0.5s ${EASE} ${delay}s backwards`,
});

export const CARD =
  "rounded-[20px] border border-black/[0.05] bg-white shadow-[0_1px_2px_rgba(24,22,54,0.04),0_10px_30px_-20px_rgba(24,22,54,0.16)]";
export const CARD_HOVER =
  "transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_2px_5px_rgba(24,22,54,0.05),0_22px_48px_-24px_rgba(34,24,78,0.24)]";
export const INK = "text-[#1c1b26]";

const NAV = [
  { Icon: Grid, href: "/home", label: "Home" },
  { Icon: Bolt, href: "/buy", label: "Buy" },
  { Icon: Bank, href: "/sell", label: "Sell" },
  { Icon: Activity, href: "/activity", label: "Activity" },
];

function Rail({ active }: { active?: string }) {
  // /overview shares the "Home" rail slot.
  const on = (href: string) => active === href || (active === "/overview" && href === "/home");
  return (
    <div className="sticky top-0 hidden h-screen w-[68px] shrink-0 flex-col items-center justify-between self-start bg-[#161520] py-6 sm:flex">
      <div className="flex flex-col items-center gap-2">
        <img src="/logo-light.png" alt="NordStern" className="mb-3 size-9 object-contain" />
        {NAV.map(({ Icon, href, label }) => (
          <Link
            key={href}
            href={href}
            title={label}
            className={cn(
              "grid size-10 place-items-center rounded-[13px] text-[18px] transition-colors duration-200",
              on(href)
                ? "bg-brand/[0.16] text-white ring-1 ring-inset ring-brand/20"
                : "text-white/45 hover:bg-white/[0.06] hover:text-white/80",
            )}
          >
            <Icon />
          </Link>
        ))}
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="grid size-10 place-items-center rounded-[13px] text-[18px] text-white/40 transition-colors hover:bg-white/[0.06] hover:text-white/80">
          <Book />
        </span>
        <Link
          href="/profile"
          title="Profile"
          className={cn(
            "grid size-10 place-items-center rounded-[13px] text-[18px] transition-colors",
            active === "/profile"
              ? "bg-brand/[0.16] text-white ring-1 ring-inset ring-brand/20"
              : "text-white/40 hover:bg-white/[0.06] hover:text-white/80",
          )}
        >
          <User />
        </Link>
        <span className="my-1 h-px w-6 rounded-full bg-white/10" />
        <span className="size-8 rounded-full bg-gradient-to-br from-brand-300 to-brand-600 ring-1 ring-white/15" />
      </div>
    </div>
  );
}

function Topbar() {
  return (
    <div className="sticky top-0 z-30 flex items-center gap-3 border-b border-black/[0.05] bg-[#faf9ff]/85 px-6 py-4 backdrop-blur">
      <div className="flex items-center gap-1.5 text-[15px] font-semibold">
        <span className="italic tracking-tight">Mizu</span>
        <span className="rounded-md bg-brand-100 px-1.5 py-0.5 text-[10px] font-bold not-italic tracking-wide text-brand-800">
          PAY
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f6eccf] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#8a6410]">
        <span className="size-1.5 rounded-full bg-[#c9992e]" /> SANDBOX
      </span>
      <span className="hidden rounded-full border border-black/[0.06] bg-white/70 px-2.5 py-1 text-[10px] font-medium text-muted sm:inline">
        Stellar · {APP.asset}
      </span>
      <div className="ml-auto flex items-center gap-2.5">
        <span className="hidden items-center gap-2 rounded-full border border-black/[0.06] bg-white px-4 py-2 text-[12.5px] text-subtle lg:flex">
          <Search className="text-[15px]" /> Search transactions, memos…
        </span>
        <Link
          href="/verify"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#fef3c7] px-3 py-1.5 text-[11px] font-semibold text-[#b45309] transition-colors hover:bg-[#fde68a]"
        >
          Verify identity
        </Link>
        <span className="grid size-9 place-items-center rounded-full border border-black/[0.06] bg-white text-muted transition-colors hover:text-ink">
          <Bell className="text-[15px]" />
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-base" aria-hidden>
          🐸
        </span>
      </div>
    </div>
  );
}

/** Full-page console frame — dark rail + brand top bar + padded content area. */
export function ConsoleShell({
  active,
  children,
}: {
  active?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-[#f4f4f8]">
      <Rail active={active} />
      <div className="min-w-0 flex-1 bg-[radial-gradient(130%_100%_at_50%_-20%,#faf9ff_0%,#f5f5f9_55%,#f1f0f6_100%)]">
        <Topbar />
        <div className="p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

/* --------------------------------- kit --------------------------------- */
export function Card({
  className,
  hover,
  style,
  children,
}: {
  className?: string;
  hover?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div style={style} className={cn(CARD, hover && CARD_HOVER, "p-5", className)}>
      {children}
    </div>
  );
}

export function PanelHead({ title, meta }: { title: string; meta?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <p className={cn("text-[13.5px] font-medium", INK)}>{title}</p>
      {meta}
    </div>
  );
}

export function Kpi({
  label,
  value,
  sub,
  accent,
  badge,
  badgeClass,
  style,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
  badge?: string;
  badgeClass?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Card hover style={style}>
      <div className="flex items-start justify-between">
        <p className="text-[12.5px] font-medium text-muted">{label}</p>
        {badge && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
              badgeClass,
            )}
          >
            {badge}
          </span>
        )}
      </div>
      <p
        className={cn(
          "mt-3.5 text-[27px] font-medium leading-none tracking-[-0.02em] tabular-nums sm:text-[29px]",
          accent ? "text-[color:var(--color-up)]" : INK,
        )}
      >
        {value}
      </p>
      <p className="mt-2.5 text-[11.5px] text-subtle">{sub}</p>
    </Card>
  );
}
