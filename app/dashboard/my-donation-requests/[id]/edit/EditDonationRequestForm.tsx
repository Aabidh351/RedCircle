"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const bloodGroups = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];

const inputClass =
  "w-full rounded-xl border border-[#E8DEDA] bg-white px-4 py-3 text-sm text-[#35272A] outline-none transition placeholder:text-[#B5A9A4] focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-[#49383B]";

export default function EditDonationRequestForm({
  requestId,
}: {
  requestId?: string;
}) {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const router = useRouter();

  const [formData, setFormData] = useState({
    recipientName: "",
    district: "",
    upazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "",
    donationDate: "",
    donationTime: "",
    message: "",
  });
  const [requestLoading, setRequestLoading] = useState(!!requestId);
  useEffect(() => {
  if (!requestId) return;

  const fetchRequest = async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        router.replace("/login");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests/${requestId}`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to load request.");
        router.replace("/dashboard/my-donation-requests");
        return;
      }

      const request = result.request;

      if (request.status !== "pending") {
        toast.error("Only pending requests can be edited.");
        router.replace(`/dashboard/my-donation-requests/${requestId}`);
        return;
      }

      setFormData({
        recipientName: request.recipientName || "",
        district: request.district || "",
        upazila: request.upazila || "",
        hospitalName: request.hospitalName || "",
        fullAddress: request.fullAddress || "",
        bloodGroup: request.bloodGroup || "",
        donationDate: request.donationDate || "",
        donationTime: request.donationTime || "",
        message: request.message || "",
      });
    } catch (error) {
      console.error("Fetching request failed:", error);
      toast.error("Something went wrong while loading the request.");
    } finally {
      setRequestLoading(false);
    }
  };

  fetchRequest();
}, [requestId, router]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
  event.preventDefault();

  try {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      toast.error("Authentication failed. Please log in again.");
      return;
    }

    const response = await fetch(
  `${process.env.NEXT_PUBLIC_API_URL}/api/donation-requests${requestId ? `/${requestId}` : ""}`,
  {
    method: requestId ? "PUT" : "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.token}`,
    },
    body: JSON.stringify(formData),
  }
);

    const result = await response.json();

    if (!response.ok) {
      toast.error(result.message || "Failed to create donation request.");
      return;
    }

    toast.success(
  requestId
    ? "Donation request updated successfully!"
    : "Donation request created successfully!"
);

router.push("/dashboard/my-donation-requests");
  } catch (error) {
    console.error("Donation request submission failed:", error);
    toast.error("Something went wrong. Please try again.");
  }
};

  const today = new Date().toLocaleDateString("en-CA");

  if (isPending) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
      </div>
    );
  }
  if (requestLoading) {
  return (
    <div className="flex min-h-64 items-center justify-center">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
    </div>
  );
}

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6">
      {/* Page Heading */}
      <div>
        <Link
          href="/dashboard"
          className="text-sm font-medium text-[#8E2337] hover:underline"
        >
          ← Back to Dashboard
        </Link>

        <h2 className="mt-4 text-2xl font-bold text-[#35272A] sm:text-3xl">
          {requestId ? "Save Changes" : "Submit Donation Request"}
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#8C7E79]">
          {requestId ? "Provide the details below to request a blood donation./nYour request will be visible to potential donors."
          :"Provide the details below to update a blood donation request."};
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="overflow-hidden rounded-2xl border border-[#EDE4DF] bg-white shadow-sm"
      >
        {/* Requester Information */}
        <div className="border-b border-[#F0EAE6] p-5 sm:p-7">
          <h3 className="text-lg font-bold text-[#35272A]">
            Requester Information
          </h3>

          <p className="mt-1 text-sm text-[#8C7E79]">
            Your account information is automatically provided.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Requester Name</label>
              <input
                type="text"
                value={user?.name || ""}
                readOnly
                className={`${inputClass} cursor-not-allowed bg-[#F8F6F4]`}
              />
            </div>

            <div>
              <label className={labelClass}>Requester Email</label>
              <input
                type="email"
                value={user?.email || ""}
                readOnly
                className={`${inputClass} cursor-not-allowed bg-[#F8F6F4]`}
              />
            </div>
          </div>
        </div>

        {/* Recipient Information */}
        <div className="border-b border-[#F0EAE6] p-5 sm:p-7">
          <h3 className="text-lg font-bold text-[#35272A]">
            Recipient Information
          </h3>

          <p className="mt-1 text-sm text-[#8C7E79]">
            Tell us about the person who needs blood.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="recipientName" className={labelClass}>
                Recipient Name *
              </label>
              <input
                id="recipientName"
                name="recipientName"
                value={formData.recipientName}
                onChange={handleChange}
                placeholder="Enter recipient's name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="bloodGroup" className={labelClass}>
                Blood Group *
              </label>
              <select
                id="bloodGroup"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select blood group</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="district" className={labelClass}>
                District *
              </label>
              <input
                id="district"
                name="district"
                value={formData.district}
                onChange={handleChange}
                placeholder="Enter district"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="upazila" className={labelClass}>
                Upazila *
              </label>
              <input
                id="upazila"
                name="upazila"
                value={formData.upazila}
                onChange={handleChange}
                placeholder="Enter upazila"
                className={inputClass}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="hospitalName" className={labelClass}>
                Hospital Name *
              </label>
              <input
                id="hospitalName"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleChange}
                placeholder="Enter hospital name"
                className={inputClass}
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="fullAddress" className={labelClass}>
                Full Address *
              </label>
              <textarea
                id="fullAddress"
                name="fullAddress"
                value={formData.fullAddress}
                onChange={handleChange}
                placeholder="Enter the complete hospital address"
                rows={3}
                className={inputClass}
                required
              />
            </div>
          </div>
        </div>

        {/* Donation Schedule */}
        <div className="border-b border-[#F0EAE6] p-5 sm:p-7">
          <h3 className="text-lg font-bold text-[#35272A]">
            Donation Schedule
          </h3>

          <p className="mt-1 text-sm text-[#8C7E79]">
            When is the blood donation needed?
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="donationDate" className={labelClass}>
                Donation Date *
              </label>
              <input
                id="donationDate"
                name="donationDate"
                type="date"
                min={today}
                value={formData.donationDate}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div>
              <label htmlFor="donationTime" className={labelClass}>
                Donation Time *
              </label>
              <input
                id="donationTime"
                name="donationTime"
                type="time"
                value={formData.donationTime}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="p-5 sm:p-7">
          <h3 className="text-lg font-bold text-[#35272A]">
            Additional Information
          </h3>

          <p className="mt-1 text-sm text-[#8C7E79]">
            Share any other relevant details with potential donors.
          </p>

          <div className="mt-5">
            <label htmlFor="message" className={labelClass}>
              Message (Optional)
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write any additional information here..."
              rows={4}
              className={inputClass}
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#F0EAE6] bg-[#FCFAF9] p-5 sm:flex-row sm:px-7">
          <Link
            href="/dashboard"
            className="rounded-xl border border-[#E8DEDA] px-6 py-3 text-center text-sm font-semibold text-[#756A67] transition hover:bg-[#F7F3EF]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="rounded-xl bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#741B2D]"
          >
            {requestId ? "Save Changes" : "Submit Donation Request"}
          </button>
        </div>
      </form>
    </div>
  );
}
