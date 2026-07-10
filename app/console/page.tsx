import { ConsoleDashboard } from "@/components/mockups/console-dashboard";

// Full-page operator console — the exact Overview design used in the landing
// hero (same rail, top bar, KPI/reserve/transaction/exception cards, colors and
// motion), presented full-bleed as a real page. The landing component is reused
// verbatim; the wrapper only drops the floating-mockup frame so it fills the
// viewport edge-to-edge.
export default function ConsolePage() {
  return (
    <div className="min-h-screen bg-[#f4f4f8] [&>div]:min-h-screen [&>div]:!rounded-none [&>div]:!border-0 [&>div]:!shadow-none">
      <ConsoleDashboard view="overview" />
    </div>
  );
}
