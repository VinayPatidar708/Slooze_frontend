"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@apollo/client";
import { GET_DASHBOARD_STATS } from "@/lib/graphql";
import { useAuth } from "@/context/AuthContext";
import { StatCard } from "@/components/dashboard/StatCard";
import { TrafficChart } from "@/components/dashboard/TrafficChart";
import { EarningsChart } from "@/components/dashboard/EarningsChart";
import { StorePerformance } from "@/components/dashboard/StorePerformance";
import { PageSpinner } from "@/components/ui/Spinner";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const { isManager, isLoading: authLoading } = useAuth();
  const router = useRouter();

  // role gate — store keepers can't be here
  useEffect(() => {
    if (!authLoading && !isManager) router.replace("/products");
  }, [isManager, authLoading, router]);

  const { data, loading } = useQuery(GET_DASHBOARD_STATS, { skip: !isManager });

  if (authLoading || loading || !isManager) return <PageSpinner />;

  const s = data?.dashboardStats;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Overview of your commodities platform</p>
      </div>

      {/* Top stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Estimated Sale"   value={s?.totalRevenue}      isCurrency trend={s?.trendPercent} />
        <StatCard title="All Traffic"      value={s?.allTraffic}                   subtitle="Users online" />
        <StatCard title="User Subscribers" value={s?.userSubscribers}              subtitle="Active subs" />
        <StatCard title="Unsubscribed"     value={s?.userUnsubscribed}             subtitle="This period" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <TrafficChart data={s?.trafficData ?? []} />
        <EarningsChart data={s?.monthlyEarnings ?? []} />
      </div>

      {/* Store performance + earnings summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StorePerformance bars={s?.storePerformance ?? []} />

        {/* Big earnings number */}
        <div className="rounded-xl border dark:border-[#2a2d3e] bg-white dark:bg-[#1a1d2e] p-5 flex flex-col justify-between">
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Estimated Earning</p>
          <p className="text-4xl font-bold text-indigo-500 mt-2">
            {formatCurrency(s?.totalRevenue ?? 0)}
          </p>
          <p className="text-xs text-green-500 mt-2">+{s?.trendPercent}% trend this period</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-gray-500 dark:text-gray-400">
            <div className="flex flex-col">
              <span>All Traffic</span>
              <span className="font-bold text-gray-900 dark:text-white">{s?.allTraffic}</span>
            </div>
            <div className="flex flex-col">
              <span>Your Store</span>
              <span className="font-bold text-gray-900 dark:text-white">{s?.storeTraffic}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
