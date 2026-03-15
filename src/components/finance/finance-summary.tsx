import { Card } from "@/components/ui/card";

const financeCards = [
  { label: "Revenue", value: "EGP 642,400" },
  { label: "COGS", value: "EGP 391,170" },
  { label: "Gross Profit", value: "EGP 251,230" },
  { label: "Expenses", value: "EGP 80,190" },
  { label: "Net Profit", value: "EGP 171,040" },
  { label: "Cashflow", value: "EGP 93,800" }
];

export function FinanceSummary() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {financeCards.map((item) => (
        <Card key={item.label}>
          <p className="text-sm text-slate-500">{item.label}</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{item.value}</p>
        </Card>
      ))}
    </div>
  );
}
