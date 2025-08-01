import { useQuery } from "@tanstack/react-query";

interface PlatformStats {
  projectsFunded: number;
  bsvRaised: string;
  activeInvestors: number;
  successRate: number;
}

export default function PlatformStats() {
  const { data: stats, isLoading } = useQuery<PlatformStats>({
    queryKey: ["/api/stats/platform"],
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="text-center">
            <div className="h-8 bg-card rounded mb-2 animate-pulse" />
            <div className="h-4 bg-card rounded w-3/4 mx-auto animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  const statsDisplay = [
    {
      value: stats?.projectsFunded || 0,
      label: "Projects Funded",
    },
    {
      value: stats?.bsvRaised ? `₿${parseFloat(stats.bsvRaised).toFixed(8)}` : "₿0.00000000",
      label: "BSV Raised",
    },
    {
      value: stats?.activeInvestors || 0,
      label: "Active Investors",
    },
    {
      value: stats?.successRate ? `${stats.successRate}%` : "0%",
      label: "Success Rate",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
      {statsDisplay.map((stat, index) => (
        <div key={index} className="text-center">
          <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
          <div className="text-sm text-muted-foreground">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
