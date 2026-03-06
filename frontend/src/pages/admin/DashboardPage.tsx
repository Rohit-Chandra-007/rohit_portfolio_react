import { useEffect, useState } from "react";
import { MetricCard } from "../../components/admin/MetricCard";
import { api } from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import type { DashboardMetrics } from "../../types";

export function DashboardPage() {
  const { token } = useAuth();
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);

  useEffect(() => {
    if (!token) return;
    void api.getDashboard(token).then(setMetrics);
  }, [token]);

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
      <MetricCard label="Projects" value={metrics?.projects ?? "-"} />
      <MetricCard label="Blog posts" value={metrics?.blogs ?? "-"} />
      <MetricCard label="Skills" value={metrics?.skills ?? "-"} />
      <MetricCard label="Messages" value={metrics?.messages ?? "-"} />
      <MetricCard label="Unread" value={metrics?.unreadMessages ?? "-"} />
    </div>
  );
}
