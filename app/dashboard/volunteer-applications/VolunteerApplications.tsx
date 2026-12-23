"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type Application = {
  _id: string;
  userId: string;
  name: string;
  email: string;
  reason: string;
  experience: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
};

export default function VolunteerApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [activeFilter, setActiveFilter] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [reviewingId, setReviewingId] = useState<string | null>(null);

  const fetchApplications = async () => {

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/volunteers/applications?status=${activeFilter}`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to load applications.");
        return;
      }

      setApplications(result.applications || []);
    } catch (error) {
      console.error("Fetching applications failed:", error);
      toast.error("Something went wrong while loading applications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  let ignore = false;

  const loadApplications = async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        if (!ignore) {
          toast.error("Authentication failed. Please log in again.");
        }
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/volunteers/applications?status=${activeFilter}`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        if (!ignore) {
          toast.error(result.message || "Failed to load applications.");
        }
        return;
      }

      if (!ignore) {
        setApplications(result.applications || []);
      }
    } catch (error) {
      if (!ignore) {
        console.error("Fetching applications failed:", error);
        toast.error("Something went wrong while loading applications.");
      }
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  };

  loadApplications();

  return () => {
    ignore = true;
  };
}, [activeFilter]);

  const reviewApplication = async (
    id: string,
    status: "approved" | "rejected"
  ) => {
    const confirmed = window.confirm(
      status === "approved"
        ? "Are you sure you want to approve this application? The applicant will become a volunteer."
        : "Are you sure you want to reject this application?"
    );

    if (!confirmed) return;

    setReviewingId(id);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/volunteers/${id}/review`,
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
        toast.error(result.message || "Failed to review application.");
        return;
      }

      toast.success(result.message);
      setLoading(true);
      await fetchApplications();
    } catch (error) {
      console.error("Review application failed:", error);
      toast.error("Something went wrong while reviewing.");
    } finally {
      setReviewingId(null);
    }
  };

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-[#8E2337]">
          ADMIN DASHBOARD
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#292524]">
          Volunteer Applications
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Review applications from donors who want to become volunteers.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {["pending", "approved", "rejected"].map((filter) => (
          <button
            key={filter}
            onClick={() => {
              setLoading(true);
              setActiveFilter(filter);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
              activeFilter === filter
                ? "bg-[#8E2337] text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-[#8E2337] hover:text-[#8E2337]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex min-h-60 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
        </div>
      ) : applications.length === 0 ? (
        <div className="flex min-h-60 flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-5 text-center">
          <div className="mb-3 text-4xl">🙋</div>
          <h2 className="text-lg font-semibold text-gray-800">
            No {activeFilter} applications
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            There are currently no {activeFilter} volunteer applications.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {applications.map((application) => (
            <div
              key={application._id}
              className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {application.name}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    {application.email}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    application.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : application.status === "approved"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                  }`}
                >
                  {application.status}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700">
                    Why do they want to volunteer?
                  </h3>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                    {application.reason}
                  </p>
                </div>

                {application.experience && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700">
                      Previous Experience
                    </h3>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                      {application.experience}
                    </p>
                  </div>
                )}

                <p className="text-xs text-gray-400">
                  Applied on:{" "}
                  {new Date(application.createdAt).toLocaleDateString()}
                </p>
              </div>

              {application.status === "pending" && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                  <button
                    onClick={() =>
                      reviewApplication(application._id, "approved")
                    }
                    disabled={reviewingId === application._id}
                    className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-700 disabled:opacity-50"
                  >
                    {reviewingId === application._id
                      ? "Processing..."
                      : "Approve"}
                  </button>

                  <button
                    onClick={() =>
                      reviewApplication(application._id, "rejected")
                    }
                    disabled={reviewingId === application._id}
                    className="rounded-lg border border-red-200 bg-white px-5 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
