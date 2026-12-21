
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type DonationRequest = {
  _id: string;
  recipientName: string;
  district: string;
  upazila: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  hospitalName: string;
  status: string;
};

export default function DonationRequests() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests`
        );

        const result = await response.json();

        if (response.ok) {
          setRequests(result.requests || []);
        }
      } catch (error) {
        console.error("Fetching donation requests failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;

    return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
  };

  return (
    <main className="min-h-screen bg-[#F7F3EF] px-4 py-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#8E2337]">
            Be Someone&apos;s Lifeline
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#292524] sm:text-4xl">
            Blood Donation Requests
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Explore people who need blood donations. Your contribution
            could help save a life.
          </p>
        </div>

        {loading ? (
          <div className="flex min-h-60 items-center justify-center">
            <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
          </div>
        ) : requests.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-gray-800">
              No Pending Requests
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              There are no active blood donation requests right now.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {requests.map((request) => (
              <div
                key={request._id}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-red-50 px-4 py-2 text-lg font-bold text-[#8E2337]">
                    {request.bloodGroup}
                  </span>

                  <span
  className={`rounded-full px-3 py-1 text-xs font-semibold ${
    request.status === "pending"
      ? "bg-yellow-50 text-yellow-700"
      : "bg-blue-50 text-blue-700"
  }`}
>
  {request.status === "inprogress" ? "In Progress" : "Pending"}
</span>
                </div>

                <h2 className="mt-5 text-lg font-bold text-gray-800">
                  {request.recipientName}
                </h2>

                <div className="mt-4 space-y-3 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold text-gray-800">
                      Location:
                    </span>{" "}
                    {request.upazila}, {request.district}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Hospital:
                    </span>{" "}
                    {request.hospitalName}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Donation Date:
                    </span>{" "}
                    {request.donationDate}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Donation Time:
                    </span>{" "}
                    {formatTime(request.donationTime)}
                  </p>
                </div>

                <Link
                  href={`/donation-requests/${request._id}`}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#8E2337] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#741C2D]"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
