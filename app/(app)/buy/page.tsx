import Link from "next/link";
import { cn } from "@/lib/cn";
import { ArrowDownToLine, Lock, ArrowRight, Info, ShieldCheck } from "lucide-react";
import { APP, DiditTag } from "@/components/app/brand";
import { ConsoleShell, Card, PanelHead, INK, reveal } from "@/components/app/console";

const inr = (n: number) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function BuyPage() {
  const amount = 5000;
  const receive = amount / APP.rateInr;

  return (
    <ConsoleShell active="/buy">
      <div className="space-y-5">
        <div style={reveal(0.02)}>
          <p className={cn("text-[19px] font-semibold", INK)}>Buy {APP.asset}</p>
          <p className="text-[12px] text-subtle">Convert INR to {APP.asset} and receive it in your wallet.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          {/* Converter */}
          <Card style={reveal(0.06)} className="space-y-5">
            <div>
              <label className="text-[12.5px] font-medium text-muted">You pay</label>
              <div className="mt-2 flex items-center rounded-xl border border-black/[0.06] bg-surface px-4 transition-colors duration-200 focus-within:border-subtle">
                <span className="text-lg font-semibold text-subtle">₹</span>
                <input
                  disabled
                  defaultValue={amount.toLocaleString("en-IN")}
                  className="w-full bg-transparent px-2 py-3.5 text-lg font-semibold text-ink outline-none"
                />
                <span className="text-sm font-medium text-subtle">INR</span>
              </div>
            </div>

            <div>
              <label className="text-[12.5px] font-medium text-muted">You receive</label>
              <div className="mt-2 flex items-center rounded-xl border border-black/[0.06] bg-white px-4">
                <input
                  readOnly
                  value={receive.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  className="w-full bg-transparent px-2 py-3.5 text-lg font-semibold text-ink outline-none"
                />
                <span className="text-sm font-medium text-brand-700">{APP.asset}</span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-[13px]">
              <span className="text-muted">Rate</span>
              <span className={cn("font-medium", INK)}>1 {APP.asset} ≈ {inr(APP.rateInr)}</span>
            </div>

            <button
              disabled
              className="inline-flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-brand-200 px-6 text-sm font-medium text-white"
            >
              <Lock className="size-4" /> Verify to unlock buying
            </button>
          </Card>

          {/* Side info */}
          <div className="space-y-5">
            <Card style={reveal(0.1)}>
              <PanelHead title="Before you buy" />
              <div className="space-y-3">
                <Step Icon={ShieldCheck} title="Verify once" desc="A one-time identity check with didit." />
                <Step Icon={ArrowDownToLine} title="Pay in INR" desc="Bank transfer or UPI, at the live rate." />
                <Step Icon={ArrowRight} title={`Receive ${APP.asset}`} desc="Delivered to your linked wallet." />
              </div>
            </Card>

            <div className="flex items-start gap-3 rounded-[20px] border border-black/[0.05] bg-white p-4 text-[13px] text-muted" style={reveal(0.14)}>
              <Info className="mt-0.5 size-4 shrink-0 text-brand-700" />
              <p>
                Buying is locked until your identity is verified with <DiditTag className="text-[13px]" />.{" "}
                <Link href="/verify" className="font-medium text-brand-700 hover:text-brand-800">
                  Verify now <ArrowRight className="inline size-3.5" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}

function Step({ Icon, title, desc }: { Icon: typeof Info; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-brand/[0.12] text-brand-800">
        <Icon className="size-[18px]" />
      </span>
      <div>
        <p className={cn("text-[13px] font-medium", INK)}>{title}</p>
        <p className="text-[11.5px] text-subtle">{desc}</p>
      </div>
    </div>
  );
}
