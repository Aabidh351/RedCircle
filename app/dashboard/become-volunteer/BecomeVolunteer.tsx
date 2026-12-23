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

  const [application, setApplication] = useState<{
  status: "pending" | "rejected";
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
) : application?.status === "pending" ? (
  <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
    <h2 className="text-lg font-semibold text-yellow-800">
      Application Under Review
    </h2>
    <p className="mt-2 text-sm text-yellow-700">
      Your volunteer application has been submitted successfully.
      An administrator will review it soon.
    </p>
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
      </div>
    )}


      <form
        onSubmit={handleSubmit}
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
          {loading ? "Submitting..." : "Submit Application"}
        </button>
      </form>
      {/* Keep your existing form here */}
  </>
)}
    </div>
  );
}
