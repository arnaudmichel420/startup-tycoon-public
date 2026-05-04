
"use client";

import { useEffect, useState } from "react";

type PublicStats = {
  saveAt: number;
  version: number;
  state: {
    money: number;
    clickValue: number;
    incomePerSecond: number;
    totalClicks: number;
    totalEarned: number;
    upgrades: Array<{
      id: string;
      name: string;
      icon: string;
      baseCost: number;
      incomePerSecondGain: number;
      count: number;
      description: string;
    }>;
  };
};

export default function Home() {
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await fetch("/public-stats.json");

        if (!response.ok) {
          throw new Error("Failed to load public stats");
        }

        setStats((await response.json()) as PublicStats);
      } catch {
        setError("Impossible de charger public-stats.json");
      } finally {
        setIsLoading(false);
      }
    }

    loadStats();
  }, []);

  return (
    <div className="container mx-auto py-16">
      <h1 className="text-2xl text-center">Startup Tycoon - Public Stats</h1>

      {isLoading && <span>Loading public-stats.json...</span>}
      {error && <span>{error}</span>}

      {stats && (
        <div className="flex flex-col gap-4">
          <span>Total earned: {stats.state.totalEarned}</span>
          <span>Total clicks: {stats.state.totalClicks}</span>
          <span>Income/sec: {stats.state.incomePerSecond}</span>
        </div>
      )}
    </div>
  );
}
