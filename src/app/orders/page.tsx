import { PageShell } from "@/components/layout/page-shell";
import { OrdersTable } from "@/components/orders/orders-table";
import { Card } from "@/components/ui/card";

export default function OrdersPage() {
  return (
    <PageShell title="Orders" description="Track all orders by lifecycle status and courier execution.">
      <Card title="Order Queues" subtitle="All Orders, Pending, Delivered, Returned, Exchanges, Cancelled." >
        <div className="grid gap-2 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
          <p>All Orders: 1,284</p>
          <p>Pending: 83</p>
          <p>Delivered: 1,021</p>
          <p>Returned: 71</p>
          <p>Exchanges: 46</p>
          <p>Cancelled: 63</p>
        </div>
      </Card>
      <OrdersTable />
    </PageShell>
  );
}
