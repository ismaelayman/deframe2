import { PageShell } from "@/components/layout/page-shell";
import { InventoryOverview } from "@/components/inventory/inventory-overview";
import { Card } from "@/components/ui/card";

export default function InventoryPage() {
  return (
    <PageShell title="Inventory" description="Movement-based stock engine with variant granularity and alerts.">
      <Card title="Stock Equation" subtitle="Stock Remaining = Produced + Returns + Exchange In - Sold - Exchange Out - Damaged - Personal Use">
        <p className="text-sm text-slate-700">
          Inventory is always derived from <code>inventory_movements</code>. No static stock numbers are stored.
        </p>
      </Card>
      <InventoryOverview />
    </PageShell>
  );
}
