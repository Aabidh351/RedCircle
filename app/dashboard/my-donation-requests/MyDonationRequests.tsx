
"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import Link from "next/link";

type DonationRequest = {
  _id: string;
  recipientName: string;
  district: string;
  upazila: string;
  hospitalName: string;
  fullAddress: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  message?: string;
  status: "pending" | "inprogress" | "done" | "canceled";
  donorName?: string;
  donorEmail?: string;
  createdAt: string;
};


const filters = [
  "all",
  "pending",
  "inprogress",
  "done",
  "canceled",
] as const;

export default function MyDonationRequests() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          toast.error("Authentication failed. Please log in again.");
          setLoading(false);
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
        toast.error("Something went wrong while loading requests.");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);


  const filteredRequests =
    activeFilter === "all"
      ? requests
      : requests.filter((request) => request.status === activeFilter);

  const statusStyles: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    inprogress: "bg-blue-100 text-blue-800",
    done: "bg-green-100 text-green-800",
    canceled: "bg-red-100 text-red-800",
  };


const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
};


  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-[#8E2337]">
          DONOR DASHBOARD
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#292524]">
          My Donation Requests
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          View and manage your blood donation requests.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => {
          const count =
            filter === "all"
              ? requests.length
              : requests.filter((request) => request.status === filter).length;

          return (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
                activeFilter === filter
                  ? "bg-[#8E2337] text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-[#8E2337] hover:text-[#8E2337]"
              }`}
            >
              {filter === "inprogress" ? "In Progress" : filter} ({count})
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="flex min-h-60 flex-col items-center justify-center px-5 text-center">
            <div className="mb-3 text-4xl">🩸</div>
            <h2 className="text-lg font-semibold text-gray-800">
              No donation requests found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              {activeFilter === "all"
                ? "You haven't created any donation requests yet."
                : `You don't have any ${activeFilter} requests.`}
            </p>
          </div>
        ) : (
          
<div className="overflow-x-auto">
  <table className="w-full min-w-212.5 table-fixed text-left text-sm">
    <colgroup>
      <col style={{ width: "17%" }} />
      <col style={{ width: "22%" }} />
      <col style={{ width: "14%" }} />
      <col style={{ width: "18%" }} />
      <col style={{ width: "12%" }} />
      <col style={{ width: "17%" }} />
    </colgroup>

    <thead className="bg-[#F7F3EF] text-gray-600">
      <tr>
        <th className="px-5 py-4 font-semibold">Recipient</th>
        <th className="px-5 py-4 font-semibold">Location</th>
        <th className="px-5 py-4 font-semibold">Blood Group</th>
        <th className="px-5 py-4 font-semibold">Donation Date</th>
        <th className="px-5 py-4 font-semibold">Time</th>
        <th className="px-5 py-4 font-semibold">Status</th>
      </tr>
    </thead>

    <tbody className="divide-y divide-gray-100">
      {filteredRequests.map((request) => {
        const requestUrl = `/dashboard/my-donation-requests/${request._id}`;

        return (
          <tr
            key={request._id}
            className="transition hover:bg-[#F7F3EF]"
          >
            <td className="px-5 py-4 font-medium text-gray-800">
              <Link href={requestUrl} className="block">
                {request.recipientName}
              </Link>
            </td>

            <td className="px-5 py-4 text-gray-600">
              <Link href={requestUrl} className="block">
                {request.district}, {request.upazila}
              </Link>
            </td>

            <td className="px-5 py-4 font-semibold text-[#8E2337]">
              <Link href={requestUrl} className="block">
                {request.bloodGroup}
              </Link>
            </td>

            <td className="px-5 py-4 text-gray-600">
              <Link href={requestUrl} className="block">
                {request.donationDate}
              </Link>
            </td>

            <td className="px-5 py-4 text-gray-600">
              <Link href={requestUrl} className="block">
                {formatTime(request.donationTime)}
              </Link>
            </td>

            <td className="px-5 py-4">
              <Link href={requestUrl} className="block">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    statusStyles[request.status] ||
                    "bg-gray-100 text-gray-700"
                  }`}
                >
                  {request.status === "inprogress"
                    ? "In Progress"
                    : request.status}
                </span>
              </Link>
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
</div>

        )}
      </div>

      <p className="text-sm text-gray-500">
        Showing {filteredRequests.length} of {requests.length} requests.
      </p>
    </div>
  );
}
