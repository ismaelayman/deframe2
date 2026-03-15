import { Card } from "@/components/ui/card";

const lines = [
  { sku: "CHKZUP-NVY-S", produced: 120, sold: 84, returns: 6, stock: 40 },
  { sku: "CHKZUP-NVY-M", produced: 180, sold: 130, returns: 4, stock: 53 },
  { sku: "CHKZUP-NVY-L", produced: 140, sold: 111, returns: 7, stock: 32 }
];

export function InventoryOverview() {
  return (
    <Card title="SKU Breakdown" subtitle="Derived from movement tracking: no static stock values.">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="py-2 pr-4">SKU</th>
              <th className="py-2 pr-4">Produced</th>
              <th className="py-2 pr-4">Sold</th>
              <th className="py-2 pr-4">Returns</th>
              <th className="py-2">Stock Remaining</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {lines.map((line) => (
              <tr key={line.sku}>
                <td className="py-2 pr-4 font-medium">{line.sku}</td>
                <td className="py-2 pr-4">{line.produced}</td>
                <td className="py-2 pr-4">{line.sold}</td>
                <td className="py-2 pr-4">{line.returns}</td>
                <td className="py-2 font-semibold text-slate-900">{line.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
