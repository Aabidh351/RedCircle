"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type Profile = {
  name: string;
  email: string;
  image?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  role: string;
  phone: string;
  sharePhone: boolean;
};

const bloodGroups = [
  "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-",
];

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [formData, setFormData] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          toast.error("Authentication failed. Please log in again.");
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/profile`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          toast.error(result.message || "Failed to load profile.");
          return;
        }

        const updatedProfile = {
          ...result.profile,
          phone: result.profile.phone || "",
          sharePhone: result.profile.sharePhone === true,
        };
        
        setProfile(updatedProfile);
        setFormData(updatedProfile);
      } catch (error) {
        console.error("Fetching profile failed:", error);
        toast.error("Something went wrong while loading your profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (field: keyof Profile, value: string) => {
    setFormData((previous) =>
      previous ? { ...previous, [field]: value } : previous
    );
  };

  const saveProfile = async (updatedData: Profile) => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
      throw new Error("Authentication failed. Please log in again.");
    }

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/profile`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.token}`,
        },
        body: JSON.stringify({
          name: updatedData.name,
          bloodGroup: updatedData.bloodGroup,
          district: updatedData.district,
          upazila: updatedData.upazila,
          image: updatedData.image,
          phone: updatedData.phone,
          sharePhone: updatedData.sharePhone,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to update profile.");
    }

    return result;
  };

  const handleSave = async () => {
    if (!formData) return;

    try {
      setSaving(true);

      const result = await saveProfile(formData);

      setProfile(formData);
      setEditing(false);
      toast.success(result.message || "Profile updated successfully.");
    } catch (error) {
      console.error("Updating profile failed:", error);
      toast.error(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file || !profile) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      return;
    }

    try {
      setUploading(true);

      const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

      if (!apiKey) {
        throw new Error("ImageBB API key is missing.");
      }

      const imageData = new FormData();
      imageData.append("image", file);

      const uploadResponse = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body: imageData,
        }
      );

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok || !uploadResult.success) {
        throw new Error("Failed to upload profile picture.");
      }

      const imageUrl = uploadResult.data.url;

      const updatedProfile = {
        ...profile,
        image: imageUrl,
      };

      const result = await saveProfile(updatedProfile);

      setProfile(updatedProfile);
      setFormData((previous) =>
        previous ? { ...previous, image: imageUrl } : previous
      );

      toast.success(result.message || "Profile picture updated.");
    } catch (error) {
      console.error("Image upload failed:", error);
      toast.error(
        error instanceof Error ? error.message : "Image upload failed."
      );
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleCancel = () => {
    setFormData(profile);
    setEditing(false);
  };

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#8E2337]/15 border-t-[#8E2337]" />
      </div>
    );
  }

  if (!profile || !formData) {
    return (
      <div className="rounded-2xl border border-[#EDE5DF] bg-white p-10 text-center">
        <p className="font-semibold text-[#292321]">
          Unable to load your profile.
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Please refresh the page and try again.
        </p>
      </div>
    );
  }

  const avatar = profile.image || "";
  const initial = profile.name?.charAt(0).toUpperCase() || "U";

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-10">
      {/* Page heading */}
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E2337]">
          Account Settings
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#292321] sm:text-4xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your personal information and account details.
        </p>
      </div>

      {/* Profile header */}
      <section className="overflow-hidden rounded-2xl border border-[#EDE5DF] bg-white shadow-sm">
        <div className="relative h-36 overflow-hidden bg-linear-to-r from-[#741C2D] via-[#8E2337] to-[#B34B5F] sm:h-44">
          <div className="absolute -right-10 -top-24 h-64 w-64 rounded-full border-35 border-white/10" />
          <div className="absolute -bottom-28 right-1/3 h-64 w-64 rounded-full border-35 border-white/10" />

          <div className="relative left-5 -bottom-5 text-white/60 sm:left-10 flex flex-col justify-items-end">
            <p className="text-xs font-semibold uppercase tracking-[0.2em]">
              RedCircle
            </p>
            <p className="mt-1 text-sm">
              Every drop connects a life.
            </p>
          </div>
        </div>

        <div className="px-6 pb-2 md:pb-14 sm:px-10">
<div className="relative z-10 -mt-12 pb-5 flex flex-col gap-5 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
              <div className="relative">
                {avatar ? (
                  <Image
                    src={avatar}
                    alt={profile.name}
                    width={112}
                    height={112}
                    unoptimized
                    className="h-28 w-28 rounded-2xl border-4 border-white bg-white object-cover shadow-md"
                  />
                ) : (
                  <div className="flex h-28 w-28 items-center justify-center rounded-2xl border-4 border-white bg-[#8E2337] text-4xl font-bold text-white shadow-md">
                    {initial}
                  </div>
                )}

                <span className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#F7E9EC] text-sm font-bold text-[#8E2337]">
                  +
                </span>
              </div>

              <div className="relative z-10 md:translate-y-16 pb-1 text-center sm:translate-y-16 sm:text-left">
  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8E2337]">
    Your RedCircle Account
  </p>

  <h2 className="text-2xl font-bold tracking-tight text-[#292321] sm:text-3xl">
    {profile.name || "RedCircle Member"}
  </h2>

  <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
    <span className="inline-flex items-center gap-2 rounded-lg bg-[#F7F3EF] px-3 py-1.5 text-sm font-medium text-[#514743]">
      <svg
        className="h-4 w-4 text-[#8E2337]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
      {profile.email}
    </span>

    <span className="rounded-lg bg-[#F7E9EC] px-3 py-1.5 text-xs font-bold capitalize text-[#8E2337]">
      {profile.role || "Donor"}
    </span>
  </div>
</div>
            </div>

            <div className="flex justify-center sm:pb-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="inline-flex items-center gap-2 rounded-xl border border-[#8E2337]/20 bg-[#FDF8F7] px-4 py-2.5 text-sm font-semibold text-[#8E2337] transition hover:bg-[#F7E9EC] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#8E2337]/30 border-t-[#8E2337]" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
                      <path d="M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4" />
                    </svg>
                    Change Photo
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Personal information */}
      <section className="overflow-hidden rounded-2xl border border-[#EDE5DF] bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-[#F0EBE7] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <h3 className="text-lg font-bold text-[#292321]">
              Personal Information
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Your basic information and contact details.
            </p>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8E2337] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#741C2D]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4Z" />
              </svg>
              Edit Profile
            </button>
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid gap-x-7 gap-y-6 sm:grid-cols-2">
            {/* Full name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#514743]">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                disabled={!editing}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full rounded-xl border border-[#EDE5DF] bg-[#FDFBF8] px-4 py-3.5 text-sm text-[#292321] outline-none transition placeholder:text-gray-400 focus:border-[#8E2337] focus:bg-white focus:ring-4 focus:ring-[#8E2337]/5 disabled:cursor-not-allowed disabled:bg-[#F8F6F4] disabled:text-gray-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#514743]">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-[#EDE5DF] bg-[#F8F6F4] px-4 py-3.5 text-sm text-gray-500 outline-none"
              />
              <p className="mt-1.5 text-xs text-gray-400">
                Email address cannot be changed.
              </p>
            </div>

            {/* Blood group */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#514743]">
                Blood Group
              </label>
              <select
                value={formData.bloodGroup}
                disabled={!editing}
                onChange={(e) => handleChange("bloodGroup", e.target.value)}
                className="w-full rounded-xl border border-[#EDE5DF] bg-[#FDFBF8] px-4 py-3.5 text-sm text-[#292321] outline-none transition focus:border-[#8E2337] focus:bg-white focus:ring-4 focus:ring-[#8E2337]/5 disabled:cursor-not-allowed disabled:bg-[#F8F6F4] disabled:text-gray-500"
              >
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            {/* District */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#514743]">
                District
              </label>
              <input
                type="text"
                value={formData.district}
                disabled={!editing}
                onChange={(e) => handleChange("district", e.target.value)}
                className="w-full rounded-xl border border-[#EDE5DF] bg-[#FDFBF8] px-4 py-3.5 text-sm text-[#292321] outline-none transition focus:border-[#8E2337] focus:bg-white focus:ring-4 focus:ring-[#8E2337]/5 disabled:cursor-not-allowed disabled:bg-[#F8F6F4] disabled:text-gray-500"
              />
            </div>

            {/* Upazila */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#514743]">
                Upazila
              </label>
              <input
                type="text"
                value={formData.upazila}
                disabled={!editing}
                onChange={(e) => handleChange("upazila", e.target.value)}
                className="w-full rounded-xl border border-[#EDE5DF] bg-[#FDFBF8] px-4 py-3.5 text-sm text-[#292321] outline-none transition focus:border-[#8E2337] focus:bg-white focus:ring-4 focus:ring-[#8E2337]/5 disabled:cursor-not-allowed disabled:bg-[#F8F6F4] disabled:text-gray-500"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="my-5">
            <label className="mb-2 block text-sm font-semibold text-[#514743]">
              Phone Number
            </label>

            <input
              type="tel"
              value={formData.phone}
              disabled={!editing}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="Enter your phone number"
              className="w-full rounded-xl border border-[#EDE5DF] bg-[#FDFBF8] px-4 py-3.5 text-sm text-[#292321] outline-none transition focus:border-[#8E2337] focus:bg-white focus:ring-4 focus:ring-[#8E2337]/5 disabled:cursor-not-allowed disabled:bg-[#F8F6F4] disabled:text-gray-500"
            />
          </div>

          {/* Phone Sharing */}
          <div className="flex items-center gap-3 sm:col-span-2">
            <input
              id="sharePhone"
              type="checkbox"
              checked={formData.sharePhone}
              disabled={!editing}
              onChange={(e) =>
                setFormData((previous) =>
                  previous
                    ? { ...previous, sharePhone: e.target.checked }
                    : previous
                )
              }
              className="h-4 w-4 accent-[#8E2337]"
            />
          
            <label htmlFor="sharePhone" className="text-sm text-[#514743]">
              Allow other users to see my phone number in donor search results.
            </label>
          </div>

          {editing && (
            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#F0EBE7] pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="rounded-xl border border-[#E5DDD7] px-6 py-3 text-sm font-semibold text-[#514743] transition hover:bg-[#F8F6F4] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#8E2337] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#741C2D] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Account information */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#EDE5DF] bg-[#FDFBF8] p-5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7E9EC] text-[#8E2337]">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5m0-8h.01" />
          </svg>
        </div>

        <div>
          <p className="text-sm font-semibold text-[#514743]">
            Keep your profile up to date
          </p>
          <p className="mt-1 text-sm leading-relaxed text-gray-500">
            Accurate blood group and location information helps people find
            suitable donors when they need help.
          </p>
        </div>
      </div>
    </div>
  );
}
