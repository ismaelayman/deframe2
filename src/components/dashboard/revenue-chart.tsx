"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const series = [
  { label: "Jan", revenue: 42000 },
  { label: "Feb", revenue: 49000 },
  { label: "Mar", revenue: 53000 },
  { label: "Apr", revenue: 61000 },
  { label: "May", revenue: 57000 },
  { label: "Jun", revenue: 64000 }
];

export function RevenueChart() {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <LineChart data={series}>
          <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
          <YAxis stroke="#64748b" fontSize={12} />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
