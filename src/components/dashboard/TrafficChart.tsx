"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card } from "../ui/Card";
import { useTheme } from "next-themes";

type TrafficPoint = {
  day: string;
  allTraffic: number;
  yourStore: number;
  userSubscriber: number;
  userUnsubscribed: number;
};

export function TrafficChart({ data }: { data: TrafficPoint[] }) {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const textColor = dark ? "#94a3b8" : "#6b7280";

  return (
    <Card className="col-span-2">
      <p className="font-semibold mb-4 text-sm text-gray-500 dark:text-gray-400">Traffic Details</p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} barSize={6} barGap={2}>
          <XAxis dataKey="day" tick={{ fontSize: 11, fill: textColor }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: textColor }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: dark ? "#1a1d2e" : "#fff",
              border: dark ? "1px solid #2a2d3e" : "1px solid #e5e7eb",
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="allTraffic"       name="All Traffic"        fill="#6366f1" radius={[4,4,0,0]} />
          <Bar dataKey="yourStore"        name="Your Store"         fill="#10b981" radius={[4,4,0,0]} />
          <Bar dataKey="userSubscriber"   name="User Subscriber"    fill="#f59e0b" radius={[4,4,0,0]} />
          <Bar dataKey="userUnsubscribed" name="User Unsubscribed"  fill="#8b5cf6" radius={[4,4,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
