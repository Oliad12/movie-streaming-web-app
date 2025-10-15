"use client";

import { useEffect, useState } from "react";



export default function AnalyticsPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    async function fetchStats() {
      const res = await fetch("/api/admin/analytics");
      const data = await res.json();
      setStats(data);
    }
    fetchStats();
  }, []);

  if (!stats) return <p>Loading...</p>;

  const data = {
    labels: stats.months,
    datasets: [
      {
        label: "New Subscribers",
        data: stats.newSubscribers,
        backgroundColor: "rgba(75,192,192,0.6)",
      },
    ],
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Analytics Dashboard</h1>
      <Bar data={data} />
    </div>
  );
}
