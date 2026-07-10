import { type ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { ArrowRight, Lock } from "lucide-react";

/* ------------------------------------------------------------------ *
 * App-surface primitives. Same tokens/radii/motion idioms as the
 * landing page (rounded-card, border-line, surface, brand), tuned for
 * the tighter density of an operator/customer console.
 * ------------------------------------------------------------------ */

/** White outlined panel — the console's default card. */
export function Panel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-mock border border-line bg-white", className)}>{children}</div>
  );
}

/** A single KPI tile: label, big value, sub-line, and a corner icon. */
export function StatTile({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <Panel className="p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-muted">{label}</p>
        {icon && <span className="text-brand-700">{icon}</span>}
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-ink">{value}</p>
      {sub && <p className="mt-1 text-sm text-subtle">{sub}</p>}
    </Panel>
  );
}

/** Section title with an optional trailing action (e.g. "View all"). */
export function SectionHeader({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold tracking-tight text-ink">{title}</h2>
      {action}
    </div>
  );
}

/** Large action card (Buy / Sell) with an optional "verify first" lock. */
export function ActionCard({
  href,
  icon,
  title,
  desc,
  cta,
  locked,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  desc: string;
  cta: string;
  locked?: boolean;
}) {
  return (
    <Link
      href={href}
      className="group block rounded-mock border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_12px_30px_-12px_rgba(111,95,214,0.25)]"
    >
      <div className="flex items-center justify-between">
        <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand group-hover:text-white">
          {icon}
        </span>
        {locked && (
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted">
            <Lock className="size-3" /> Verify first
          </span>
        )}
      </div>
      <p className="mt-4 text-lg font-semibold text-ink">{title}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-transform group-hover:translate-x-0.5">
        {cta} <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}

/** Empty-state block for lists with no rows yet. */
export function EmptyState({
  icon,
  title,
  desc,
  className,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center gap-3 py-16 text-center", className)}>
      <span className="grid size-14 place-items-center rounded-2xl bg-surface text-subtle">{icon}</span>
      <div>
        <p className="text-base font-semibold text-ink">{title}</p>
        <p className="mx-auto mt-1 max-w-xs text-sm text-muted">{desc}</p>
      </div>
    </div>
  );
}

/** Labeled provider chip used under the login card and on the verify page. */
export function ProviderChip({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-mock border border-line bg-white px-4 py-3 text-center">
      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">{label}</span>
      <span className="text-sm">{children}</span>
    </div>
  );
}
