"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type DonationRequest = {
  _id: string;
  requesterName: string;
  recipientName: string;
  district: string;
  upazila: string;
  hospitalName: string;
  bloodGroup: string;
  donationDate: string;
  donationTime: string;
  status: "pending" | "inprogress" | "done" | "canceled";
};

export default function AllDonationRequests() {
  const [requests, setRequests] = useState<DonationRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const { data: session } = authClient.useSession();

  const role = (
    session?.user as { role?: string } | undefined
  )?.role;

  const isAdmin = role === "admin";
  const isVolunteer = role === "volunteer";

  // Fetch requests according to the user's role.
  const fetchRequests = useCallback(async () => {
    if (!session?.user || (!isAdmin && !isVolunteer)) return;

    setLoading(true);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const endpoint = isAdmin
        ? "/api/admin/donation-requests"
        : "/api/donation-requests/volunteer/all-requests";

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${endpoint}${
          filter !== "all" ? `?status=${filter}` : ""
        }`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to fetch donation requests.");
        return;
      }

      setRequests(result.requests || []);
    } catch (error) {
      console.error("Fetching donation requests failed:", error);
      toast.error("Failed to fetch donation requests.");
    } finally {
      setLoading(false);
    }
  }, [filter, isAdmin, isVolunteer, session?.user]);

  // Update request status.
  const updateRequestStatus = async (
    requestId: string,
    status: DonationRequest["status"]
  ) => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const endpoint = isAdmin
        ? `/api/admin/donation-requests/${requestId}/status`
        : `/api/donation-requests/volunteer/${requestId}/status`;

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to update request status.");
        return;
      }

      toast.success("Request status updated successfully.");
      await fetchRequests();
    } catch (error) {
      console.error("Updating request status failed:", error);
      toast.error("Failed to update request status.");
    }
  };

  // Delete requests (admin only).
  const deleteRequest = async (requestId: string) => {
    if (!isAdmin) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this donation request?"
    );

    if (!confirmed) return;

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/donation-requests/${requestId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to delete request.");
        return;
      }

      toast.success("Donation request deleted successfully.");
      await fetchRequests();
    } catch (error) {
      console.error("Deleting request failed:", error);
      toast.error("Failed to delete donation request.");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRequests();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchRequests]);

  return (
    <section className="space-y-6">
      {/* Page Heading */}
      <div>
        <p className="text-sm font-medium text-[#8E2337]">
          {isAdmin ? "Administration" : "Volunteer Dashboard"}
        </p>

        <h1 className="mt-1 text-2xl font-bold text-[#35272A]">
          All Blood Donation Requests
        </h1>

        <p className="mt-2 text-sm text-[#8C7E79]">
          {isAdmin
            ? "View and manage all blood donation requests."
            : "View blood donation requests and update their statuses."}
        </p>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        {[
          { label: "All Requests", value: "all" },
          { label: "Pending", value: "pending" },
          { label: "In Progress", value: "inprogress" },
          { label: "Done", value: "done" },
          { label: "Canceled", value: "canceled" },
        ].map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === item.value
                ? "bg-[#8E2337] text-white"
                : "border border-[#E9DFDA] bg-white text-[#6F625D] hover:bg-[#FDFBF8]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Requests */}
      {loading ? (
        <div className="rounded-2xl border border-[#F0EAE6] bg-white p-10 text-center text-sm text-[#8C7E79]">
          Loading donation requests...
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-2xl border border-[#F0EAE6] bg-white p-10 text-center">
          <p className="font-semibold text-[#35272A]">
            No donation requests found
          </p>
          <p className="mt-1 text-sm text-[#8C7E79]">
            There are no requests under this status.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#F0EAE6] bg-white">
          <table className="w-full min-w-225 text-left">
            <thead className="bg-[#FDFBF8] text-xs uppercase tracking-wide text-[#8C7E79]">
              <tr>
                <th className="px-5 py-4">Recipient</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Blood Group</th>
                <th className="px-5 py-4">Donation Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F0EAE6]">
              {requests.map((request) => (
                <tr
                  key={request._id}
                  className="transition hover:bg-[#FDFBF8]"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#35272A]">
                      {request.recipientName}
                    </p>
                    <p className="text-xs text-[#8C7E79]">
                      {request.hospitalName}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-[#6F625D]">
                    {request.upazila}, {request.district}
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-[#F7E9EC] px-3 py-1.5 text-sm font-bold text-[#8E2337]">
                      {request.bloodGroup}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-[#35272A]">
                      {request.donationDate}
                    </p>
                    <p className="text-xs text-[#8C7E79]">
                      {request.donationTime}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                        request.status === "pending"
                          ? "bg-amber-50 text-amber-700"
                          : request.status === "inprogress"
                            ? "bg-blue-50 text-blue-700"
                            : request.status === "done"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                      }`}
                    >
                      {request.status === "inprogress"
                        ? "In Progress"
                        : request.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/donation-requests/${request._id}`}
                        className="rounded-lg bg-[#F7E9EC] px-3 py-2 text-xs font-semibold text-[#8E2337] transition hover:bg-[#F0DCE1]"
                      >
                        View
                      </Link>

                      <select
  value={request.status}
  onChange={(e) =>
    updateRequestStatus(
      request._id,
      e.target.value as DonationRequest["status"]
    )
  }
  className="rounded-lg border border-[#E9DFDA] bg-white px-2 py-2 text-xs font-semibold text-[#35272A] outline-none focus:border-[#8E2337]"
>
  {isAdmin ? (
    <>
      <option value="pending">Pending</option>
      <option value="inprogress">In Progress</option>
      <option value="done">Done</option>
      <option value="canceled">Canceled</option>
    </>
  ) : (
    <>
      {request.status === "pending" && (
        <>
          <option value="pending">Pending</option>
          <option value="inprogress">In Progress</option>
        </>
      )}

      {request.status === "inprogress" && (
        <>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </>
      )}

      {request.status === "done" && (
        <>
          <option value="done">Done</option>
          <option value="inprogress">In Progress</option>
        </>
      )}
    </>
  )}
</select>

                      {isAdmin && (
                        <button
                          onClick={() => deleteRequest(request._id)}
                          className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
