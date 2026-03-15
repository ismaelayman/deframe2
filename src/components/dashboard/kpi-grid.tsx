import { Card } from "@/components/ui/card";

const metrics = [
  { label: "Revenue", value: "EGP 642,400" },
  { label: "Gross Profit", value: "EGP 251,230" },
  { label: "Net Profit", value: "EGP 171,040" },
  { label: "Units Sold", value: "4,912" },
  { label: "Return Rate", value: "5.4%" },
  { label: "Sell-through", value: "72.1%" },
  { label: "Inventory Value", value: "EGP 311,000" },
  { label: "Orders Pending", value: "83" }
];

export function KpiGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.label}>
          <p className="text-sm text-slate-500">{metric.label}</p>
          <p className="mt-1 text-xl font-semibold text-slate-900">{metric.value}</p>
        </Card>
      ))}
    </div>
  );
}
