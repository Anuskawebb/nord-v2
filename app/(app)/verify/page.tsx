import Link from "next/link";
import { cn } from "@/lib/cn";
import { ShieldCheck, IdCard, ScanFace, BadgeCheck, ArrowRight, Lock, Clock } from "lucide-react";
import { APP, DiditTag, NordSternTag, StellarTag } from "@/components/app/brand";
import { ConsoleShell, Card, INK, reveal } from "@/components/app/console";

const STEPS = [
  { Icon: IdCard, title: "Personal details", desc: "Name, date of birth, and address." },
  { Icon: ScanFace, title: "Document & selfie", desc: "A government ID and a quick liveness check." },
  { Icon: BadgeCheck, title: "Instant review", desc: "Most checks finish in under a minute." },
];

export default function VerifyPage() {
  return (
    <ConsoleShell active="/verify">
      <div className="space-y-6">
        {/* Hero */}
        <div className="text-center" style={reveal(0.02)}>
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand/[0.12] text-brand-700">
            <ShieldCheck className="size-7" />
          </span>
          <h1 className={cn("mt-4 text-3xl font-bold tracking-tight", INK)}>Verify your identity</h1>
          <p className="mx-auto mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
            A one-time check, handled securely by DIDIT, that unlocks buying and selling {APP.asset}
            {" "}here and across participating NordStern-powered services.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-subtle">
            <span>Identity by</span>
            <DiditTag className="text-xs" />
            <span className="px-1">·</span>
            <span>Network by</span>
            <NordSternTag className="text-xs" />
          </div>
        </div>

        {/* Steps */}
        <div className="grid gap-4 sm:grid-cols-3" style={reveal(0.08)}>
          {STEPS.map(({ Icon, title, desc }, i) => (
            <Card key={title}>
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-2xl bg-brand/[0.12] text-brand-800">
                  <Icon className="size-5" />
                </span>
                <span className="text-sm font-semibold text-subtle">0{i + 1}</span>
              </div>
              <p className={cn("mt-4 font-semibold", INK)}>{title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-muted">{desc}</p>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div
          style={reveal(0.14)}
          className="relative overflow-hidden rounded-[20px] border border-brand-100 bg-gradient-to-br from-brand-50 to-brand-100 p-8 text-center"
        >
          <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-brand/20 blur-2xl" />
          <div className="relative">
            <p className={cn("text-lg font-semibold", INK)}>Ready in about a minute</p>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
              Have a government ID handy. Your details are encrypted and never shared beyond the
              verification.
            </p>
            <button className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-white transition-colors hover:bg-ink/90 active:scale-[0.98]">
              Start verification <ArrowRight className="size-4" />
            </button>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-subtle">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="size-3.5" /> Bank-grade encryption
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" /> One-time, reusable across the network
              </span>
            </div>
          </div>
        </div>

        {/* Trust rail */}
        <div className="grid grid-cols-3 gap-3" style={reveal(0.18)}>
          <TrustChip label="Identity">
            <DiditTag />
          </TrustChip>
          <TrustChip label="Infrastructure">
            <NordSternTag />
          </TrustChip>
          <TrustChip label="Settlement">
            <StellarTag />
          </TrustChip>
        </div>
      </div>
    </ConsoleShell>
  );
}

function TrustChip({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-[16px] border border-black/[0.05] bg-white px-4 py-3 text-center">
      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">{label}</span>
      <span className="flex items-center text-sm">{children}</span>
    </div>
  );
}
