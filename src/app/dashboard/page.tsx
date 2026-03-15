import { KpiGrid } from "@/components/dashboard/kpi-grid";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <PageShell title="Dashboard" description="Operational pulse: performance, risk alerts, and inventory health.">
      <KpiGrid />
      <Card title="Revenue Over Time" subtitle="Primary KPI trend for the current period.">
        <RevenueChart />
      </Card>
      <Card title="Alerts" subtitle="Actionable notifications to protect margins and service level.">
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>5 SKUs are below low-stock threshold.</li>
          <li>Return rate for CHKZUP-NVY-M exceeded 8% this week.</li>
          <li>23 orders pending for more than 48 hours.</li>
          <li>Inventory mismatch detected in Alexandria warehouse count.</li>
        </ul>
      </Card>
    </PageShell>
  );
}
