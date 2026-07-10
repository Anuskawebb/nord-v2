import Link from "next/link";
import { cn } from "@/lib/cn";
import { Receipt, ArrowRight, Download, Filter } from "lucide-react";
import { APP } from "@/components/app/brand";
import { ConsoleShell, Card, INK, reveal } from "@/components/app/console";

const FILTERS = ["All", "Buy", "Sell"];

export default function ActivityPage() {
  return (
    <ConsoleShell active="/activity">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" style={reveal(0.02)}>
          <div>
            <p className={cn("text-[19px] font-semibold", INK)}>Activity</p>
            <p className="text-[12px] text-subtle">
              Every {APP.asset} purchase, sale, and settlement, in one place.
            </p>
          </div>
          <button className="inline-flex h-10 items-center gap-2 self-start rounded-full border border-black/[0.06] bg-white px-4 text-[12.5px] font-medium text-muted transition-colors hover:text-ink">
            <Download className="size-4" /> Export
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2" style={reveal(0.06)}>
          {FILTERS.map((f, i) => (
            <button
              key={f}
              className={
                i === 0
                  ? "rounded-full bg-ink px-4 py-1.5 text-[12.5px] font-medium text-white"
                  : "rounded-full border border-black/[0.06] bg-white px-4 py-1.5 text-[12.5px] font-medium text-muted transition-colors hover:text-ink"
              }
            >
              {f}
            </button>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-[12.5px] text-subtle">
            <Filter className="size-4" /> Newest first
          </span>
        </div>

        {/* Table + empty state */}
        <Card style={reveal(0.1)} className="p-0">
          <div className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-black/[0.05] px-6 py-3 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-subtle">
            <span>Transaction</span>
            <span>Amount</span>
          </div>
          <div className="flex flex-col items-center gap-3 py-20 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-surface text-subtle">
              <Receipt className="size-7" />
            </span>
            <div>
              <p className={cn("text-[14px] font-semibold", INK)}>No transactions yet</p>
              <p className="mx-auto mt-1 max-w-xs text-[12px] text-muted">
                Once you verify and make your first purchase, your history appears here.
              </p>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <div
          style={reveal(0.14)}
          className="flex flex-col items-center gap-4 rounded-[20px] border border-brand-100 bg-gradient-to-br from-brand-50 to-brand-100 p-6 text-center sm:flex-row sm:justify-between sm:text-left"
        >
          <div>
            <p className={cn("text-[15px] font-semibold", INK)}>Nothing to show — yet</p>
            <p className="mt-1 text-[12.5px] text-muted">
              Verify your identity to unlock buying and selling {APP.asset}.
            </p>
          </div>
          <Link
            href="/verify"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/90 active:scale-[0.98]"
          >
            Verify identity <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </ConsoleShell>
  );
}
