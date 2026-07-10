"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import {
  APP,
  NordSternLogo,
  SandboxBadge,
  DiditTag,
  NordSternTag,
  StellarTag,
} from "@/components/app/brand";
import { ProviderChip } from "@/components/app/ui";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function LoginPage() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const codeComplete = code.every((d) => d !== "");
  const mount = reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 } };
  const swap = reduce
    ? {}
    : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 } };

  function setDigit(i: number, v: string) {
    const d = v.replace(/\D/g, "").slice(-1);
    setCode((prev) => {
      const next = [...prev];
      next[i] = d;
      return next;
    });
    if (d && i < 5) inputs.current[i + 1]?.focus();
  }
  function onKeyDown(i: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !code[i] && i > 0) inputs.current[i - 1]?.focus();
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100 p-4 sm:p-8">
      {/* Decorative angular brand shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-28 size-[26rem] rotate-[28deg] rounded-[4rem] bg-gradient-to-br from-brand/25 to-brand-200/20 blur-[6px]" />
        <div className="absolute -left-10 top-40 size-72 rotate-12 rounded-[3rem] bg-brand-200/30 blur-[2px]" />
        <div className="absolute -bottom-32 -right-24 size-[30rem] -rotate-12 rounded-[5rem] bg-gradient-to-tr from-brand-300/30 to-aurora-lilac/20 blur-[6px]" />
        <div className="absolute bottom-10 right-40 size-56 rotate-[24deg] rounded-[3rem] bg-brand/15 blur-[2px]" />
      </div>

      <motion.div
        {...mount}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative grid w-full max-w-5xl overflow-hidden rounded-card bg-white p-3 shadow-[0_40px_120px_-45px_rgba(75,63,158,0.4)] sm:p-4 lg:grid-cols-2"
      >
        {/* ---------------- Left: sign in ---------------- */}
        <div className="flex flex-col justify-center px-4 py-8 sm:px-10 sm:py-12">
          <div className="mx-auto w-full max-w-sm">
            {/* Brand */}
            <div className="mb-8 flex items-center justify-between">
              <NordSternLogo />
              <SandboxBadge />
            </div>

            <AnimatePresence mode="wait">
              {step === "email" ? (
                <motion.div key="email" {...swap} transition={{ duration: 0.35, ease: EASE }}>
                  <h1 className="text-3xl font-bold tracking-tight text-ink">Welcome back</h1>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    Sign in securely using your email. No passwords — just a one-time verification code.
                  </p>

                  <form
                    className="mt-6 space-y-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (email.trim()) setStep("code");
                    }}
                  >
                    <div className="flex items-center rounded-xl border border-line bg-white px-3.5 transition-colors duration-200 focus-within:border-subtle">
                      <Mail className="size-[18px] text-subtle" />
                      <input
                        type="email"
                        autoFocus
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="w-full bg-transparent px-3 py-3.5 text-[15px] text-ink outline-none focus-visible:outline-none placeholder:text-subtle"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={!email.trim()}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-700 px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(111,95,214,0.7)] transition-all hover:brightness-[1.03] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Continue <ArrowRight className="size-4" />
                    </button>
                  </form>
                  <p className="mt-4 text-xs text-subtle">
                    No passwords. We&apos;ll send a secure one-time code.
                  </p>
                </motion.div>
              ) : (
                <motion.div key="code" {...swap} transition={{ duration: 0.35, ease: EASE }}>
                  <h1 className="text-3xl font-bold tracking-tight text-ink">Check your email</h1>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    Enter the 6-digit code we sent to{" "}
                    <span className="font-medium text-ink">{email || APP.account}</span>.
                  </p>

                  <form
                    className="mt-6 space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      router.push("/home");
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-white px-3 py-2 transition-colors duration-200 focus-within:border-subtle">
                      {code.map((d, i) => (
                        <input
                          key={i}
                          ref={(el) => {
                            inputs.current[i] = el;
                          }}
                          value={d}
                          inputMode="numeric"
                          maxLength={1}
                          autoFocus={i === 0}
                          onChange={(e) => setDigit(i, e.target.value)}
                          onKeyDown={(e) => onKeyDown(i, e)}
                          placeholder="0"
                          className="h-12 w-full min-w-0 rounded-lg bg-transparent text-center text-xl font-semibold text-ink outline-none focus-visible:outline-none placeholder:text-line focus:bg-surface"
                        />
                      ))}
                    </div>
                    <button
                      type="submit"
                      disabled={!codeComplete}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-700 px-6 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(111,95,214,0.7)] transition-all hover:brightness-[1.03] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Verify &amp; continue
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStep("email");
                        setCode(Array(6).fill(""));
                      }}
                      className="w-full text-center text-sm font-medium text-muted transition-colors hover:text-ink"
                    >
                      Use a different email
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Provider trust rail — our branding */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              <ProviderChip label="Identity">
                <DiditTag />
              </ProviderChip>
              <ProviderChip label="Infrastructure">
                <NordSternTag />
              </ProviderChip>
              <ProviderChip label="Settlement">
                <StellarTag />
              </ProviderChip>
            </div>
          </div>
        </div>

        {/* ---------------- Right: NordStern logo + promo copy ---------------- */}
        <div className="relative hidden overflow-hidden rounded-[1.5rem] bg-surface lg:block">
          {/* Promo copy — top-right corner, right-aligned */}
          <div className="absolute right-8 top-24 max-w-sm text-right">
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-ink">
              Buy, sell and move
              <br /> digital assets securely
            </h2>
            <p className="mt-3 flex flex-wrap items-center justify-end gap-x-1.5 gap-y-1 text-sm leading-relaxed text-muted">
              Turn INR into {APP.asset} and back — secured by <DiditTag className="text-sm" />, settled on{" "}
              <StellarTag className="text-sm" />, provisioned by <NordSternTag className="text-sm" />.
            </p>
            <div className="mt-5 flex items-center justify-end gap-1.5">
              <span className="size-1.5 rounded-full bg-brand-200" />
              <span className="size-1.5 rounded-full bg-brand-200" />
              <span className="h-1.5 w-6 rounded-full bg-brand-700" />
            </div>
          </div>

          <img
            src="/logo-dark.png"
            alt="NordStern"
            className="absolute bottom-6 left-6 w-56 object-contain"
          />
        </div>
      </motion.div>
    </div>
  );
}
