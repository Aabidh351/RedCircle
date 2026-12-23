"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function BecomeVolunteer() {
  const router = useRouter();

  const [reason, setReason] = useState("");
  const [experience, setExperience] = useState("");
  const [loading, setLoading] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const [application, setApplication] = useState<{
  _id: string;
  status: "pending" | "rejected";
  reason: string;
  experience: string;
  createdAt: string;
} | null>(null);
  
  const [checkingApplication, setCheckingApplication] = useState(true);

  useEffect(() => {
  const fetchApplication = async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) return;

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/volunteers/my-application`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (response.ok && result.application) {
        setApplication(result.application);
        setReason(result.application.reason || "");
        setExperience(result.application.experience || "");
      }
    } catch (error) {
      console.error("Failed to check application:", error);
    } finally {
      setCheckingApplication(false);
    }
  };

  fetchApplication();
}, []);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!reason.trim()) {
      toast.error("Please tell us why you want to volunteer.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/volunteers/apply`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({ reason, experience }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Application failed.");
        return;
      }

      toast.success(result.message);
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Volunteer application failed:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e: React.SubmitEvent) => {
  e.preventDefault();

  if (!reason.trim()) {
    toast.error("Please provide a reason for applying.");
    return;
  }

  setLoading(true);

  try {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      toast.error("Authentication failed. Please log in again.");
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/volunteers/my-application`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify({ reason, experience }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      toast.error(result.message || "Failed to update application.");
      return;
    }

    toast.success(result.message);

    setApplication((prev) =>
  prev
    ? {
        ...prev,
        status: "pending",
        reason: reason.trim(),
        experience: experience.trim(),
      }
    : prev
);
    setIsEditing(false);
  } catch (error) {
    console.error("Volunteer application update failed:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

const handleDelete = async () => {
  if (!window.confirm("Are you sure you want to delete your volunteer application?")) {
    return;
  }

  setLoading(true);

  try {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      toast.error("Authentication failed. Please log in again.");
      return;
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/volunteers/my-application`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${data.token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      toast.error(result.message || "Failed to delete application.");
      return;
    }

    toast.success(result.message);

    setApplication(null);
    setReason("");
    setExperience("");
    setIsEditing(false);
  } catch (error) {
    console.error("Delete volunteer application failed:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="mx-auto max-w-2xl space-y-7">
      <div>
        <p className="text-sm font-medium text-[#8E2337]">
          VOLUNTEER PROGRAM
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#292524]">
          Become a Volunteer
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Join RedCircle and help connect blood donors with people in need.
        </p>
      </div>

      {checkingApplication ? (
  <div className="flex min-h-40 items-center justify-center">
    <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
  </div>
) : application?.status === "pending" && !isEditing ? (
  <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
    <h2 className="text-lg font-semibold text-yellow-800">
      Application Under Review
    </h2>
    <p className="mt-2 text-sm text-yellow-700">
      Your volunteer application has been submitted successfully.
      An administrator will review it soon.
    </p>
    <button
  type="button"
  onClick={() => setIsEditing(true)}
  className="mt-4 rounded-lg bg-[#8E2337] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#721C2D]"
>
  Edit Application
</button>
  </div>
) : (
  <>
    {application?.status === "rejected" && (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5">
        <h2 className="font-semibold text-red-800">
          Previous Application Rejected
        </h2>
        <p className="mt-1 text-sm text-red-700">
          You can submit a new application if you wish.
        </p>
        <button
  type="button"
  onClick={handleDelete}
  disabled={loading}
  className="mt-4 rounded-lg border border-red-300 px-5 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
>
  {loading ? "Deleting..." : "Delete Application"}
</button>
      </div>
    )}


      <form
        onSubmit={application ? handleUpdate : handleSubmit}
        className="space-y-6 rounded-xl border border-gray-200 bg-white p-6"
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Why do you want to become a volunteer? *
          </label>

          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            rows={5}
            maxLength={1000}
            placeholder="Tell us why you want to join the RedCircle volunteer team..."
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Previous volunteering experience
          </label>

          <textarea
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            rows={4}
            maxLength={1000}
            placeholder="Describe any previous volunteering or community experience (optional)."
            className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[#8E2337] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#721C2D] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
  ? "Saving..."
  : application
    ? "Update Application"
    : "Submit Application"}
        </button>
        {application && (
  <button
    type="button"
    onClick={() => {
      setIsEditing(false);
      setReason(application.reason);
      setExperience(application.experience);
    }}
    disabled={loading}
    className="w-full rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
  >
    Cancel Editing
  </button>
)}
        {application && (
  <button
    type="button"
    onClick={handleDelete}
    disabled={loading}
    className="mt-4 rounded-lg border border-red-300 px-5 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
  >
    {loading ? "Deleting..." : "Delete Application"}
  </button>
)}
      </form>
  </>
)}
    </div>
  );
}
