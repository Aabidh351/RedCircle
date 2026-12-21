"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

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
  status: string;
  requesterName: string;
  requesterEmail: string;
  donorName?: string;
  donorEmail?: string;
  createdAt: string;
  requesterId: string;
  donorId?: string;
};

export default function DonationRequestDetails({
  id,
}: {
  id: string;
}) {
  const router = useRouter();

  const { data: session } = authClient.useSession();
  const currentUser = session?.user;

  const [request, setRequest] = useState<DonationRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState(false);
  const [reopening, setReopening] = useState(false);

  const [donating, setDonating] = useState(false);
  const [showDonateModal, setShowDonateModal] = useState(false);

  const isOwner = currentUser?.id === request?.requesterId;

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          toast.error("Authentication failed. Please log in again.");
          router.replace("/login");
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/${id}`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          toast.error(result.message || "Failed to load donation request.");
          router.replace("/dashboard/my-donation-requests");
          return;
        }

        setRequest(result.request);
      } catch (error) {
        console.error("Fetching donation request failed:", error);
        toast.error("Something went wrong while loading the request.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchRequest();
  }, [id, router]);

  if (loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
      </div>
    );
  }

  if (!request) return null;

  const details = [
    ["Recipient Name", request.recipientName],
    ["Blood Group", request.bloodGroup],
    ["District", request.district],
    ["Upazila", request.upazila],
    ["Hospital", request.hospitalName],
    ["Full Address", request.fullAddress],
    ["Donation Date", request.donationDate],
    ["Donation Time", request.donationTime],
    ["Requester Name", request.requesterName],
    ["Requester Email", request.requesterEmail],
  ];

  const handleDelete = async () => {
  if (!window.confirm("Are you sure you want to delete this request?")) {
    return;
  }

  try {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      toast.error("Authentication failed. Please log in again.");
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/${id}`,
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

    toast.success("Donation request deleted successfully!");
    router.push("/dashboard/my-donation-requests");
  } catch (error) {
    console.error("Deleting donation request failed:", error);
    toast.error("Something went wrong. Please try again.");
  }
};


const handleStatusUpdate = async (status: "done" | "canceled") => {
  const message =
    status === "done"
      ? "Are you sure you want to mark this request as completed?"
      : "Are you sure you want to cancel this request?";

  if (!window.confirm(message)) return;

  try {
    setStatusUpdating(true);

    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      toast.error("Authentication failed. Please log in again.");
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/${id}/status`,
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

    setRequest((previous) =>
      previous ? { ...previous, status } : previous
    );

    toast.success(result.message);
  } catch (error) {
    console.error("Updating request status failed:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setStatusUpdating(false);
  }
};

const handleReopen = async () => {
  if (!window.confirm("Reopen this request and make it available to other donors?")) {
    return;
  }

  try {
    setReopening(true);

    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      toast.error("Authentication failed. Please log in again.");
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/${id}/reopen`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      toast.error(result.message || "Failed to reopen request.");
      return;
    }

    setRequest((previous) =>
      previous
        ? {
            ...previous,
            status: "pending",
            donorId: undefined,
            donorName: undefined,
            donorEmail: undefined,
          }
        : previous
    );

    toast.success(result.message);
  } catch (error) {
    console.error("Reopening request failed:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setReopening(false);
  }
};

const handleDonate = async () => {
  try {
    setDonating(true);

    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      toast.error("Authentication failed. Please log in again.");
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/${id}/donate`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      toast.error(result.message || "Failed to accept donation request.");
      return;
    }

    setRequest((previous) =>
      previous
        ? {
            ...previous,
            status: "inprogress",
            donorName: currentUser?.name || "",
            donorEmail: currentUser?.email || "",
          }
        : previous
    );

    setShowDonateModal(false);
    toast.success(result.message);
  } catch (error) {
    console.error("Accepting donation request failed:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setDonating(false);
  }
};


  return (
    <div className="space-y-7 md:p-10">
      <div>
        <Link
          href="/dashboard/my-donation-requests"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#8E2337]"
        >
          ← Back to My Requests
        </Link>

        <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#8E2337]">
              Donor Dashboard
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#292524] sm:text-3xl">
              Donation Request Details
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View the complete information about this donation request.
            </p>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold capitalize ${
              request.status === "pending"
                ? "bg-yellow-50 text-yellow-700"
                : request.status === "inprogress"
                  ? "bg-blue-50 text-blue-700"
                  : request.status === "done"
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-current" />
            {request.status === "inprogress"
              ? "In Progress"
              : request.status}
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
        <h2 className="mb-6 text-lg font-semibold text-gray-800">
          Request Information
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label}>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                {label}
              </p>
              <p className="mt-2 wrap-break-word text-sm font-medium text-gray-800">
                {value || "Not provided"}
              </p>
            </div>
          ))}
        </div>

        {request.message && (
          <div className="mt-7 border-t border-gray-100 pt-6">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Additional Message
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-700">
              {request.message}
            </p>
          </div>
        )}
      </div>

      {request.status === "pending" && (
  <div className="flex flex-wrap justify-end gap-3">
    {isOwner ? (
      <>
        <Link
          href={`/dashboard/my-donation-requests/${request._id}/edit`}
          className="inline-flex items-center justify-center rounded-lg bg-[#8E2337] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#741C2D]"
        >
          Edit Request
        </Link>

        <button
          onClick={handleDelete}
          className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
        >
          Delete Request
        </button>
      </>
    ) : (
      <button
        onClick={() => setShowDonateModal(true)}
        className="inline-flex items-center justify-center rounded-lg bg-[#8E2337] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#741C2D]"
      >
        Donate
      </button>
    )}
  </div>
)}



{request.status === "inprogress" && isOwner && (
  <div className="flex flex-wrap justify-end gap-3">
    <button
      onClick={() => handleStatusUpdate("done")}
      disabled={statusUpdating}
      className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {statusUpdating ? "Updating..." : "Mark as Done"}
    </button>

    <button
      onClick={() => handleStatusUpdate("canceled")}
      disabled={statusUpdating}
      className="rounded-lg border border-red-200 bg-white px-5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
    >
      Cancel Request
    </button>

    <button
  onClick={handleReopen}
  disabled={reopening}
  className="rounded-lg border border-[#8E2337] bg-white px-5 py-2.5 text-sm font-semibold text-[#8E2337] transition hover:bg-[#8E2337] hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
>
  {reopening ? "Reopening..." : "Reopen Request"}
</button>
  </div>
)}



      {request.status === "inprogress" && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
          <h2 className="mb-4 text-lg font-semibold text-gray-800">
            Donor Information
          </h2>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Donor Name
              </p>
              <p className="mt-2 text-sm font-medium text-gray-800">
                {request.donorName || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Donor Email
              </p>
              <p className="mt-2 text-sm font-medium text-gray-800">
                {request.donorEmail || "Not available"}
              </p>
            </div>
          </div>
        </div>
      )}

      {showDonateModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
      <h2 className="text-xl font-bold text-gray-800">
        Confirm Donation
      </h2>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        Are you sure you want to donate blood for this request?
        Once confirmed, the request status will change to In Progress.
      </p>

      <div className="mt-5 space-y-3 rounded-lg bg-gray-50 p-4">
        <div>
          <p className="text-xs font-medium uppercase text-gray-400">
            Donor Name
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-800">
            {currentUser?.name || "Not available"}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase text-gray-400">
            Donor Email
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-800">
            {currentUser?.email || "Not available"}
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          onClick={() => setShowDonateModal(false)}
          disabled={donating}
          className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
        >
          Cancel
        </button>

        <button
          onClick={handleDonate}
          disabled={donating}
          className="rounded-lg bg-[#8E2337] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#741C2D] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {donating ? "Confirming..." : "Confirm Donation"}
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
