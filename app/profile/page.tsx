import Link from "next/link";
import { cn } from "@/lib/cn";
import {
  ShieldCheck,
  Pencil,
  Wallet,
  Link2,
  LogOut,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { APP, DiditTag, NordSternTag, SandboxBadge } from "@/components/app/brand";
import { ConsoleShell, Card, CARD, INK, reveal } from "@/components/app/console";

function InfraRow({
  label,
  sub,
  children,
}: {
  label: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 px-6 py-4">
      <div className="min-w-0">
        <p className={cn("text-[13.5px] font-medium", INK)}>{label}</p>
        <p className="text-[11.5px] text-subtle">{sub}</p>
      </div>
      <div className="ml-auto text-[13.5px] font-medium">{children}</div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ConsoleShell active="/profile">
      <div className="space-y-5">
        <h1 style={reveal(0.02)} className={cn("text-[19px] font-semibold", INK)}>
          Profile
        </h1>

        <div className="grid items-start gap-5 lg:grid-cols-2">
          {/* ---- Left column ---- */}
          <div className="space-y-5">
            {/* Account hero — light-purple colored header */}
            <div
              style={reveal(0.06)}
              className="overflow-hidden rounded-[20px] border border-brand-100 bg-gradient-to-br from-brand-50 to-brand-100 p-6 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <div className="relative">
                  <span className="grid size-16 place-items-center rounded-full bg-white text-3xl shadow-sm ring-1 ring-black/[0.04]">
                    🐸
                  </span>
                  <button
                    className="absolute -bottom-1 -right-1 grid size-6 place-items-center rounded-full border border-line bg-white text-muted shadow-sm transition-colors hover:text-ink"
                    aria-label="Change photo"
                  >
                    <Pencil className="size-3" />
                  </button>
                </div>
                <div className="min-w-0">
                  <p className={cn("text-xl font-semibold", INK)}>Your account</p>
                  <p className="truncate text-sm text-muted">{APP.account}</p>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-[11.5px] font-medium text-brand-800/70">Full name</p>
                  <div className="mt-1 flex items-center justify-between rounded-xl border border-white/60 bg-white/70 px-4 py-3">
                    <span className={cn("text-[15px] font-medium", INK)}>Add your name</span>
                    <button className="text-muted transition-colors hover:text-ink" aria-label="Edit name">
                      <Pencil className="size-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[11.5px] font-medium text-brand-800/70">Country</p>
                  <div className="relative mt-1">
                    <select
                      defaultValue=""
                      className="w-full appearance-none rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-[15px] font-medium text-ink outline-none transition-colors duration-200 focus:border-brand-300 focus:bg-white"
                    >
                      <option value="" disabled>
                        Select your country
                      </option>
                      <option>India</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Singapore</option>
                      <option>United Arab Emirates</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                  </div>
                </div>
              </div>
            </div>

            {/* Identity verification */}
            <div
              style={reveal(0.1)}
              className="rounded-[20px] border border-[#f0e6c8] bg-[#fdfaf0] p-6 sm:p-7"
            >
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white text-brand-700 shadow-sm">
                  <ShieldCheck className="size-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className={cn("text-lg font-semibold", INK)}>Identity Verification</h2>
                    <span className="rounded-full bg-[#fef3c7] px-2.5 py-0.5 text-xs font-semibold text-[#b45309]">
                      Required
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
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
          </div>

          {/* ---- Right column ---- */}
          <div className="space-y-5">
            {/* Infrastructure */}
            <div style={reveal(0.14)} className={CARD}>
              <div className="border-b border-black/[0.05] px-6 py-5">
                <p className={cn("text-[15px] font-semibold", INK)}>Infrastructure</p>
                <p className="text-[12px] text-subtle">How this service is built, for your transparency.</p>
              </div>
              <div className="divide-y divide-black/[0.05]">
                <InfraRow label="Service" sub="The app you’re using">
                  <span className={INK}>{APP.name}</span>
                </InfraRow>
                <InfraRow label="Provisioned by" sub="Financial infrastructure">
                  <NordSternTag className="text-[13.5px]" />
                </InfraRow>
                <InfraRow label="Identity provider" sub="Verifies you once, reused across services">
                  <DiditTag className="text-[13.5px]" />
                </InfraRow>
                <InfraRow label="Environment" sub="Current network">
                  <SandboxBadge />
                </InfraRow>
              </div>
            </div>

            {/* Linked wallets */}
            <div style={reveal(0.18)} className="space-y-3">
              <div className="flex items-center gap-2 px-1">
                <Wallet className="size-[18px] text-brand-700" />
                <h2 className={cn("text-lg font-semibold", INK)}>Linked wallets</h2>
              </div>
              <Card>
                <p className="text-sm leading-relaxed text-muted">
                  Your account is your email. Link a wallet by proving you control it — you’ll be
                  asked to sign a quick verification request. Only wallets you can sign with can be
                  linked.
                </p>
                <p className="mt-5 text-sm text-subtle">No wallets linked yet.</p>
                <div className="mt-5 border-t border-black/[0.05] pt-5">
                  <button className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-line bg-white text-sm font-medium text-ink transition-colors hover:bg-surface">
                    <Link2 className="size-4" /> Connect &amp; verify a wallet
                  </button>
                </div>
              </Card>
            </div>

            {/* Sign out */}
            <div style={reveal(0.22)} className={cn(CARD, "p-2")}>
              <Link
                href="/login"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-muted transition-colors hover:bg-surface hover:text-down"
              >
                <LogOut className="size-4" /> Sign out
              </Link>
            </div>
          </div>
        </div>
      </div>
    </ConsoleShell>
  );
}
