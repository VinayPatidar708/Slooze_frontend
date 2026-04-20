"use client";

import { Card } from "../ui/Card";
import { cn } from "@/lib/utils";

type Bar = { label: string; value: number; max: number };

const colors = ["bg-indigo-500", "bg-emerald-500", "bg-amber-500", "bg-violet-500"];

export function StorePerformance({ bars }: { bars: Bar[] }) {
  return (
    <Card>
      <p className="font-semibold mb-4 text-sm text-gray-500 dark:text-gray-400">Store Performance</p>
      <div className="flex flex-col gap-4">
        {bars.map((b, i) => (
          <div key={b.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-600 dark:text-gray-400">{b.label}</span>
              <span className="font-semibold">{b.value}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-200 dark:bg-[#2a2d3e] overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all", colors[i % colors.length])}
                style={{ width: `${(b.value / b.max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
