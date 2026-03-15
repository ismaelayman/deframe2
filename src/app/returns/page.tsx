import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function ReturnsPage() {
  return (
    <PageShell title="Returns" description="Understand return reasons, rates, and opportunities for quality improvements.">
      <Card title="Return Reasons" subtitle="Size issue, quality issue, courier refusal, changed mind, damaged item.">
        <p className="text-sm text-slate-700">Return analytics are segmented per SKU, size, and city for faster corrective actions.</p>
      </Card>
    </PageShell>
  );
}
