"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card } from "../ui/Card";
import { useTheme } from "next-themes";
import { formatCurrency } from "@/lib/utils";

type Point = { month: string; total: number; store: number };

export function EarningsChart({ data }: { data: Point[] }) {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const textColor = dark ? "#94a3b8" : "#6b7280";

  return (
    <Card>
      <p className="font-semibold mb-1 text-sm text-gray-500 dark:text-gray-400">Estimated Earning</p>
      <ResponsiveContainer width="100%" height={160}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="storeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: textColor }} axisLine={false} tickLine={false} />
          <YAxis hide />
          <Tooltip
            formatter={(v: number) => formatCurrency(v)}
            contentStyle={{
              background: dark ? "#1a1d2e" : "#fff",
              border: dark ? "1px solid #2a2d3e" : "1px solid #e5e7eb",
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Area type="monotone" dataKey="total" name="Total Earning" stroke="#6366f1" fill="url(#totalGrad)" strokeWidth={2} dot={false} />
          <Area type="monotone" dataKey="store" name="Store Earning" stroke="#10b981" fill="url(#storeGrad)" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
}
