import { cn } from "@/lib/cn";
import { Check } from "lucide-react";

/* ------------------------------------------------------------------ *
 * Mizu Pay brand constants (the demo anchor provisioned by NordStern).
 * Kept in one place so every app page reads the same values.
 * ------------------------------------------------------------------ */
export const APP = {
  name: "Mizu Pay",
  asset: "MIZU",
  rateInr: 88.5,
  provider: "didit", // identity
  network: "NordStern", // infrastructure
  settlement: "Stellar", // settlement
  account: "anuskasarkarofficial@gmail.com",
} as const;

/** The soft-purple "M" avatar used as the Mizu Pay mark. */
export function MizuMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-600 text-[17px] font-semibold text-white shadow-sm",
        className,
      )}
      aria-hidden
    >
      M
    </span>
  );
}

/** Full lockup: mark + wordmark. */
export function MizuLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <MizuMark />
      <span className="text-lg font-semibold tracking-tight text-ink">{APP.name}</span>
    </span>
  );
}

/** Full NordStern lockup — comet mark + wordmark ("Nord" black/ink, "Stern" purple/brand). */
export function NordSternLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img src="/logo-dark.png" alt="NordStern" className="size-10 rounded-xl object-contain" />
      <span className="text-lg font-semibold tracking-tight text-ink">
        Nord<span className="text-brand-700">Stern</span>
      </span>
    </span>
  );
}

/** NordStern wordmark — "Nord" ink, "Stern" brand, with the comet mark. */
export function NordSternTag({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 font-semibold text-ink", className)}>
      <img src="/logo-dark.png" alt="" className="size-4 rounded-[5px] object-contain" aria-hidden />
      <span>
        Nord<span className="text-brand-700">Stern</span>
      </span>
    </span>
  );
}

/** didit identity wordmark — black check tile + name. */
export function DiditTag({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 font-semibold text-ink", className)}>
      <span className="grid size-4 place-items-center rounded-[5px] bg-ink text-white" aria-hidden>
        <Check className="size-2.5" strokeWidth={3} />
      </span>
      didit
    </span>
  );
}

/** Stellar settlement mark — logo only (no wordmark). */
export function StellarTag({ className }: { className?: string }) {
  return (
    <img
      src="/stellar_logo.png"
      alt="Stellar"
      className={cn("inline-block h-5 w-auto object-contain align-[-0.3em]", className)}
    />
  );
}

/** Small sandbox environment pill. */
export function SandboxBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill bg-brand-100 px-2.5 py-1 text-xs font-medium text-brand-800",
        className,
      )}
    >
      Sandbox
    </span>
  );
}
