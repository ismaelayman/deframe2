import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function CustomersPage() {
  return (
    <PageShell title="Customers" description="Centralized customer database with complete order and return history.">
      <Card title="Customer Database" subtitle="Used for repeat-rate analysis, city performance, and retention strategy.">
        <p className="text-sm text-slate-700">Each customer profile aggregates orders, exchanges, returns, and lifetime value.</p>
      </Card>
    </PageShell>
  );
}
