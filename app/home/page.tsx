import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  Grid,
  ChevronRight,
  ArrowUpRight,
  ArrowDownLeft,
  Check,
  Shield,
} from "@/components/ui/icons";
import { APP } from "@/components/app/brand";
import { ConsoleShell, Card, PanelHead, Kpi, INK, reveal } from "@/components/app/console";

const RATE = APP.rateInr;
const ASSET = APP.asset;

export default function HomePage() {
  return (
    <ConsoleShell active="/home">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-baseline justify-between" style={reveal(0.02)}>
          <div>
            <p className="text-[11.5px] font-medium text-brand-700">Welcome back</p>
            <p className={cn("text-[19px] font-semibold", INK)}>Hi, there</p>
          </div>
          <p className="text-[11.5px] text-subtle">Updated just now · sandbox</p>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Kpi style={reveal(0.06)} label="Your holdings" value={`0 ${ASSET}`} sub="≈ ₹0.00" />
          <Kpi style={reveal(0.13)} label="This month" value="₹0.00" sub="0 completed transactions" />
          <Kpi style={reveal(0.2)} label="Latest rate" value={`₹${RATE.toFixed(2)}`} sub={`1 ${ASSET} · live conversion`} />
          <Kpi
            style={reveal(0.27)}
            label="Identity"
            value="Unverified"
            sub="verify to unlock buying"
            badge="action"
            badgeClass="bg-[#f6eccf] text-[#8a6410]"
          />
        </div>

        {/* Body */}
        <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-5">
            <Card style={reveal(0.32)}>
              <PanelHead title="Quick actions" meta={<p className="text-[11.5px] text-subtle">2 available</p>} />
              <div>
                <ActionRow Icon={ArrowDownLeft} title={`Buy ${ASSET}`} desc={`Convert INR to ${ASSET} and receive it in your wallet.`} href="/buy" />
                <ActionRow Icon={ArrowUpRight} title={`Sell ${ASSET}`} desc={`Convert ${ASSET} back to INR, paid to your bank.`} href="/sell" />
              </div>
            </Card>

            <Card style={reveal(0.4)}>
              <PanelHead
                title="Recent activity"
                meta={<Link href="/activity" className="text-[11.5px] font-medium text-brand-700">View all →</Link>}
              />
              <div className="flex flex-col items-center gap-3 py-12 text-center">
                <span className="grid size-12 place-items-center rounded-2xl bg-surface text-subtle">
                  <ArrowDownLeft className="text-[18px]" />
                </span>
                <div>
                  <p className={cn("text-[13.5px] font-medium", INK)}>No transactions yet</p>
                  <p className="mt-1 text-[11.5px] text-subtle">Your {ASSET} purchases and sales will show up here.</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card style={reveal(0.42)}>
              <PanelHead title="Get started" />
              <Checklist label="Verify your identity" />
              <Checklist label="Make your first purchase" />
              <Checklist label="Hold a balance" />
            </Card>

            <Card style={reveal(0.56)}>
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-brand/[0.12] text-brand-800">
                  <Shield className="text-[16px]" />
                </span>
                <div>
                  <p className={cn("text-[13px] font-medium", INK)}>Verify your identity</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-subtle">
                    One quick check with didit unlocks buying and selling.
                  </p>
                </div>
              </div>
              <Link
                href="/verify"
                className="mt-4 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-ink px-4 text-[12.5px] font-medium text-white transition-colors hover:bg-ink/90"
              >
                Start verification <ChevronRight className="text-[14px]" />
              </Link>
            </Card>

            <Card style={reveal(0.62)}>
              <PanelHead
                title="Today's rate"
                meta={
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[color:var(--color-up)]">
                    <Check className="text-[12px]" /> Live
                  </span>
                }
              />
              <p className={cn("text-[26px] font-medium tracking-tight tabular-nums", INK)}>1 {ASSET}</p>
              <p className="mt-1 text-[12px] text-subtle">≈ ₹{RATE.toFixed(2)}</p>
            </Card>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}

function ActionRow({ Icon, title, desc, href }: { Icon: typeof Grid; title: string; desc: string; href: string }) {
  return (
    <Link
      href={href}
      className="group -mx-5 flex items-center gap-3 rounded-xl px-5 py-3 transition-colors duration-200 hover:bg-[#faf9fe]"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-brand/[0.12] text-[17px] text-brand-800">
        <Icon />
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("truncate text-[13px] font-medium", INK)}>{title}</p>
        <p className="truncate text-[11.5px] text-subtle">{desc}</p>
      </div>
      <span className="rounded-full border border-black/[0.05] bg-surface px-2.5 py-0.5 text-[10.5px] font-medium text-muted">
        Verify first
      </span>
      <ChevronRight className="text-[15px] text-subtle transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

function Checklist({ label }: { label: string }) {
  return (
    <Link
      href="/verify"
      className="group -mx-5 flex items-center gap-3 rounded-xl px-5 py-2.5 transition-colors duration-200 hover:bg-[#faf9fe]"
    >
      <span className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-line" />
      <span className={cn("flex-1 text-[13px] font-medium", INK)}>{label}</span>
      <ChevronRight className="text-[15px] text-subtle transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
