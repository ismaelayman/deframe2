import { FinanceSummary } from "@/components/finance/finance-summary";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";

export default function FinancePage() {
  return (
    <PageShell title="Finance" description="Revenue, profitability, expenses, and cashflow for decision making.">
      <FinanceSummary />
      <Card title="Expense Categories" subtitle="Fabric, Manufacturing, Packaging, Marketing, Shipping, Miscellaneous.">
        <p className="text-sm text-slate-700">
          Net Profit is calculated as <strong>Revenue - COGS - Expenses</strong>, with COGS based on variant-level weighted average unit cost.
        </p>
      </Card>
    </PageShell>
  );
}
