"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "../ui/Card";
import { cn, formatCurrency, formatNumber } from "@/lib/utils";

type Props = {
  title: string;
  value: string | number;
  trend?: number;
  isCurrency?: boolean;
  subtitle?: string;
};

export function StatCard({ title, value, trend, isCurrency, subtitle }: Props) {
  const up = trend !== undefined && trend >= 0;
  const displayValue = isCurrency ? formatCurrency(Number(value)) : formatNumber(Number(value));

  return (
    <Card className="flex flex-col gap-3">
      <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{title}</p>
      <p className="text-2xl font-bold tracking-tight">
        {typeof value === "string" ? value : displayValue}
      </p>
      {trend !== undefined && (
        <div className={cn("flex items-center gap-1 text-xs font-medium", up ? "text-green-500" : "text-red-500")}>
          {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{Math.abs(trend)}% vs last period</span>
        </div>
      )}
      {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
    </Card>
  );
}
