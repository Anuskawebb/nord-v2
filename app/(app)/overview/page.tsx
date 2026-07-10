import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  ShieldCheck,
  Wallet,
  TrendingUp,
  Sparkles,
  ArrowDownToLine,
  ArrowUpFromLine,
  Receipt,
  ArrowRight,
  ChevronRight,
  Circle,
} from "lucide-react";
import { APP, DiditTag, NordSternTag } from "@/components/app/brand";
import { ConsoleShell, Card, PanelHead, Kpi, INK, reveal } from "@/components/app/console";

const inr = (n: number) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function OverviewPage() {
  return (
    <ConsoleShell active="/overview">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-baseline justify-between" style={reveal(0.02)}>
          <div>
            <p className="text-[11.5px] font-medium text-brand-700">Welcome back</p>
            <p className={cn("text-[19px] font-semibold", INK)}>Hi, there</p>
          </div>
          <p className="text-[11.5px] text-subtle">Updated just now · sandbox</p>
        </div>

        {/* Identity verification banner */}
        <div
          style={reveal(0.06)}
          className="relative overflow-hidden rounded-[20px] border border-[#f0e6c8] bg-[#fdfaf0] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
              <ShieldCheck className="size-5" />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className={cn("text-lg font-semibold", INK)}>Identity Verification</h3>
                <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-xs font-semibold text-[#b45309]">
                  Required
                </span>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                Handled securely by DIDIT. A one-time check that lets you buy and sell here and
                across participating NordStern-powered services.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-subtle">
                <span>Identity by</span>
                <DiditTag className="text-xs" />
                <span className="px-1">·</span>
                <span>Network by</span>
                <NordSternTag className="text-xs" />
              </div>
              <Link
                href="/verify"
                className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/90 active:scale-[0.98]"
              >
                Start verification <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Kpi style={reveal(0.1)} label="Your holdings" value={`0 ${APP.asset}`} sub={`≈ ${inr(0)}`} />
          <Kpi style={reveal(0.16)} label="This month" value={inr(0)} sub="0 completed transactions" />
          <Kpi style={reveal(0.22)} label="Latest rate" value={`₹${APP.rateInr.toFixed(2)}`} sub={`1 ${APP.asset} · live`} />
          <Kpi
            style={reveal(0.28)}
            label="Identity"
            value="Unverified"
            sub="verify to unlock"
            badge="action"
            badgeClass="bg-[#f6eccf] text-[#8a6410]"
          />
        </div>

        {/* Body */}
        <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-5">
            {/* Actions */}
            <div className="grid gap-4 sm:grid-cols-2">
              <ActionCard
                style={reveal(0.32)}
                href="/verify"
                Icon={ArrowDownToLine}
                title={`Buy ${APP.asset}`}
                desc={`Convert INR to ${APP.asset} and receive it in your wallet.`}
              />
              <ActionCard
                style={reveal(0.36)}
                href="/verify"
                Icon={ArrowUpFromLine}
                title={`Sell ${APP.asset}`}
                desc={`Convert ${APP.asset} back to INR, paid to your bank.`}
              />
            </div>

            {/* Recent activity */}
            <Card style={reveal(0.4)}>
              <PanelHead
                title="Recent activity"
                meta={
                  <Link href="/activity" className="text-[11.5px] font-medium text-brand-700">
                    View all →
                  </Link>
                }
              />
              <div className="flex flex-col items-center gap-3 py-12 text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-surface text-subtle">
                  <Receipt className="size-6" />
                </span>
                <div>
                  <p className={cn("text-[13.5px] font-medium", INK)}>No transactions yet</p>
                  <p className="mt-1 text-[11.5px] text-subtle">
                    Your activity will appear here after your first verification.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Side rail */}
          <div className="space-y-5">
            <Card style={reveal(0.34)}>
              <PanelHead title="Get started" />
              <Checklist label="Verify your identity" />
              <Checklist label="Make your first purchase" />
              <Checklist label="Hold a balance" />
            </Card>

            <Card style={reveal(0.4)}>
              <PanelHead
                title="Today's rate"
                meta={
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[color:var(--color-up)]">
                    <Sparkles className="size-3" /> Live
                  </span>
                }
              />
              <p className={cn("text-[26px] font-medium tracking-tight tabular-nums", INK)}>1 {APP.asset}</p>
              <p className="mt-1 text-[12px] text-subtle">≈ {inr(APP.rateInr)}</p>
            </Card>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}

function ActionCard({
  href,
  Icon,
  title,
  desc,
  style,
}: {
  href: string;
  Icon: typeof Wallet;
  title: string;
  desc: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link
      href={href}
      style={style}
      className={cn(
        CARDWRAP,
        "group block p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_-24px_rgba(34,24,78,0.24)]",
      )}
    >
      <div className="flex items-center justify-between">
        <span className="grid size-11 place-items-center rounded-2xl bg-brand/[0.12] text-brand-800 transition-colors group-hover:bg-brand group-hover:text-white">
          <Icon className="size-5" />
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[10.5px] font-semibold text-muted">
          Verify first
        </span>
      </div>
      <p className={cn("mt-4 text-[15px] font-semibold", INK)}>{title}</p>
      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{desc}</p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-700">
        Verify to unlock <ArrowRight className="size-3.5" />
      </span>
    </Link>
  );
}

function Checklist({ label }: { label: string }) {
  return (
    <Link
      href="/verify"
      className="group -mx-5 flex items-center gap-3 rounded-xl px-5 py-2.5 transition-colors duration-200 hover:bg-[#faf9fe]"
    >
      <Circle className="size-5 shrink-0 text-line" />
      <span className={cn("flex-1 text-[13px] font-medium", INK)}>{label}</span>
      <ChevronRight className="size-4 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-brand-700" />
    </Link>
  );
}

const CARDWRAP =
  "rounded-[20px] border border-black/[0.05] bg-white shadow-[0_1px_2px_rgba(24,22,54,0.04),0_10px_30px_-20px_rgba(24,22,54,0.16)]";
