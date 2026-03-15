import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function AnalyticsPage() {
  return (
    <PageShell title="Analytics" description="Cross-module KPIs for product, operations, and finance performance.">
      <Card title="Core Analyses" subtitle="Product performance, revenue trends, size breakdown, return-rate analysis.">
        <p className="text-sm text-slate-700">These analytics combine order, inventory, return, and financial datasets into weekly/monthly executive views.</p>
      </Card>
    </PageShell>
  );
}
