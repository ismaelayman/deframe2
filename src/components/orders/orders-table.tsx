import { Card } from "@/components/ui/card";

const sampleOrders = [
  { id: "DF-1001", customer: "Mariam Adel", city: "Cairo", status: "Pending", courier: "Ready", amount: "EGP 1,850" },
  { id: "DF-1002", customer: "Omar Samir", city: "Alexandria", status: "Delivered", courier: "Delivered", amount: "EGP 950" },
  { id: "DF-1003", customer: "Nour Hany", city: "Giza", status: "Returned", courier: "Returned", amount: "EGP 1,200" }
];

export function OrdersTable() {
  return (
    <Card title="All Orders" subtitle="Manual entries today, API channels later (Shopify/Bosta/Paymob).">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="py-2 pr-4">Order ID</th>
              <th className="py-2 pr-4">Customer</th>
              <th className="py-2 pr-4">City</th>
              <th className="py-2 pr-4">Order Status</th>
              <th className="py-2 pr-4">Courier Status</th>
              <th className="py-2">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {sampleOrders.map((order) => (
              <tr key={order.id}>
                <td className="py-2 pr-4 font-medium">{order.id}</td>
                <td className="py-2 pr-4">{order.customer}</td>
                <td className="py-2 pr-4">{order.city}</td>
                <td className="py-2 pr-4">{order.status}</td>
                <td className="py-2 pr-4">{order.courier}</td>
                <td className="py-2">{order.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
