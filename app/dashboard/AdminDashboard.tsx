"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type AdminStats = {
  totalDonors: number;
  totalRequests: number;
  totalFunding: number;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalDonors: 0,
    totalRequests: 0,
    totalFunding: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          toast.error("Authentication failed. Please log in again.");
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/admin-stats`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          toast.error(result.message || "Failed to load dashboard statistics.");
          return;
        }

        setStats(result.stats);
        const fundingResponse = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/api/funding/admin/stats`,
  {
    headers: {
      Authorization: `Bearer ${data.token}`,
    },
  }
);

const fundingResult = await fundingResponse.json();

if (fundingResponse.ok) {
  setStats((prev) => ({
    ...prev,
    totalFunding: fundingResult.totalFunding || 0,
  }));
} else {
  toast.error(fundingResult.message || "Failed to load funding statistics.");
}
      } catch (error) {
        console.error("Fetching admin statistics failed:", error);
        toast.error("Failed to load dashboard statistics.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statistics = [
    {
      label: "Total Donors",
      value: stats.totalDonors,
      description: "Registered donor accounts",
      icon: "♙",
    },
    {
      label: "Total Funding",
      value: `৳${(stats.totalFunding ?? 0).toLocaleString("en-BD")}`,
      description: "Successful funding payments",
      icon: "৳",
    },
    {
      label: "Total Requests",
      value: stats.totalRequests,
      description: "All blood donation requests",
      icon: "♡",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <p className="text-sm font-medium text-[#8E2337]">
          Administration
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#35272A] sm:text-3xl">
          Welcome to RedCircle!
        </h2>

        <p className="mt-2 text-sm text-[#8C7E79]">
          Monitor platform activity and manage your blood donation community.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statistics.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#EDE4DF] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[#8C7E79]">
                  {stat.label}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-[#35272A]">
                  {loading ? "—" : stat.value}
                </h3>

                <p className="mt-2 text-xs text-[#A99D98]">
                  {stat.description}
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7E9EC] text-xl text-[#8E2337]">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Management Links */}
      <section>
        <h3 className="text-lg font-bold text-[#35272A]">
          Platform Management
        </h3>

        <p className="mt-1 text-sm text-[#8C7E79]">
          Manage users and donation requests.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Link
            href="/dashboard/all-users"
            className="rounded-2xl border border-[#EDE4DF] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="text-2xl text-[#8E2337]">♙</span>

            <h4 className="mt-4 font-bold text-[#35272A]">
              Manage Users
            </h4>

            <p className="mt-2 text-sm text-[#8C7E79]">
              View users, manage account status, and assign roles.
            </p>

            <span className="mt-4 inline-block text-sm font-semibold text-[#8E2337]">
              View Users →
            </span>
          </Link>

          <Link
            href="/dashboard/all-blood-donation-request"
            className="rounded-2xl border border-[#EDE4DF] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <span className="text-2xl text-[#8E2337]">♡</span>

            <h4 className="mt-4 font-bold text-[#35272A]">
              Manage Donation Requests
            </h4>

            <p className="mt-2 text-sm text-[#8C7E79]">
              Review and manage all blood donation requests.
            </p>

            <span className="mt-4 inline-block text-sm font-semibold text-[#8E2337]">
              View Requests →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}