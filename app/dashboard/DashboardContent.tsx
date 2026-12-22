"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import AdminDashboard from "./AdminDashboard";
import VolunteerDashboard from "./VolunteerDashboard";

type DonationRequest = {
  _id: string;
  recipientName: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  donationDate: string;
  donationTime: string;
  status: "pending" | "inprogress" | "done" | "canceled";
  createdAt?: string;
};

export default function DashboardContent() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const { data: session } = authClient.useSession();
  const role = (
    session?.user as { role?: string } | undefined
  )?.role;

  useEffect(() => {
  if (!session?.user || role !== "donor") return;

  const fetchRequests = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          toast.error("Authentication failed. Please log in again.");
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/my-requests`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          toast.error(result.message || "Failed to load donation requests.");
          return;
        }

        setRequests(result.requests || []);
      } catch (error) {
        console.error("Fetching donation requests failed:", error);
        toast.error("Failed to load donation requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [role, session?.user]);

  const stats = [
    {
      label: "Total Requests",
      value: requests.length,
      description: "Your donation requests",
      icon: "♡",
    },
    {
      label: "Pending",
      value: requests.filter((request) => request.status === "pending").length,
      description: "Waiting for a donor",
      icon: "◷",
    },
    {
      label: "Completed",
      value: requests.filter((request) => request.status === "done").length,
      description: "Lives you've helped",
      icon: "✓",
    },
  ];

  const recentRequests = [...requests]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.donationDate).getTime() -
        new Date(a.createdAt || a.donationDate).getTime()
    )
    .slice(0, 3);

  const statusStyles: Record<string, string> = {
    pending: "bg-amber-50 text-amber-700",
    inprogress: "bg-blue-50 text-blue-700",
    done: "bg-green-50 text-green-700",
    canceled: "bg-gray-100 text-gray-600",
  };

  if (role === "admin") {
  return <AdminDashboard />;
}
  if (role === "volunteer") {
  return <VolunteerDashboard />;
}

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-[#8E2337]">
            Donor Dashboard
          </p>

          <h2 className="mt-2 text-2xl font-bold text-[#35272A] sm:text-3xl">
            Welcome to RedCircle!
          </h2>

          <p className="mt-2 text-sm text-[#8C7E79]">
            Every drop connects a life. Thank you for being part of our
            community.
          </p>
        </div>

        <Link
          href="/dashboard/create-donation-request"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8E2337] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#741B2D]"
        >
          <span className="text-lg">+</span>
          Create Donation Request
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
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

      {/* Recent Requests */}
      <section className="overflow-hidden rounded-2xl border border-[#EDE4DF] bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-[#F0EAE6] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#35272A]">
              Recent Donation Requests
            </h3>

            <p className="mt-1 text-sm text-[#8C7E79]">
              Keep track of your recent requests.
            </p>
          </div>

          <Link
            href="/dashboard/my-donation-requests"
            className="text-sm font-semibold text-[#8E2337] hover:underline"
          >
            View All Requests →
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
          </div>
        ) : recentRequests.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F7E9EC] text-3xl text-[#8E2337]">
              ♡
            </div>

            <h4 className="mt-5 text-lg font-bold text-[#35272A]">
              No donation requests yet
            </h4>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#8C7E79]">
              You haven&apos;t created any donation requests. When you do,
              they&apos;ll appear here.
            </p>

            <Link
              href="/dashboard/create-donation-request"
              className="mt-6 rounded-xl border border-[#8E2337] px-5 py-2.5 text-sm font-semibold text-[#8E2337] transition hover:bg-[#8E2337] hover:text-white"
            >
              Create Your First Request
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#F0EAE6]">
            {recentRequests.map((request) => (
              <Link
                key={request._id}
                href={`/dashboard/my-donation-requests/${request._id}`}
                className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#FDFBF8] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7E9EC] text-lg font-bold text-[#8E2337]">
                    {request.bloodGroup}
                  </div>

                  <div>
                    <h4 className="font-bold text-[#35272A]">
                      {request.recipientName}
                    </h4>

                    <p className="mt-1 text-sm text-[#8C7E79]">
                      {request.upazila}, {request.district}
                    </p>

                    <p className="mt-1 text-xs text-[#A99D98]">
                      {request.donationDate} · {request.donationTime}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                    statusStyles[request.status] || "bg-gray-100 text-gray-600"
                  }`}
                >
                  {request.status === "inprogress"
                    ? "In Progress"
                    : request.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Helpful Reminder */}
      <section className="rounded-2xl border border-[#EAD5D9] bg-[#F9EFF1] p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-[#8E2337]">
            ♥
          </div>

          <div>
            <h3 className="font-bold text-[#632333]">
              Be someone&apos;s reason to live.
            </h3>

            <p className="mt-1 text-sm leading-6 text-[#79545D]">
              A single blood donation can make a meaningful difference.
              Keep your profile updated so people can connect with you
              when help is needed.
            </p>

            <Link
              href="/dashboard/profile"
              className="mt-3 inline-block text-sm font-semibold text-[#8E2337] hover:underline"
            >
              Update Your Profile →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
