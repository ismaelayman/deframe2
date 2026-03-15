import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function ProductionPage() {
  return (
    <PageShell title="Production" description="Track production batches, unit cost, and inventory feed.">
      <Card title="Production Batches" subtitle="Each batch writes produced inventory movements by SKU variant.">
        <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
          <li>Batch Name</li>
          <li>Product / Color / Sizes Produced</li>
          <li>Units Produced</li>
          <li>Cost per Unit and Total Production Cost</li>
          <li>Production Date</li>
        </ul>
      </Card>
    </PageShell>
  );
}
