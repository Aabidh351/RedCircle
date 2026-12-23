"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Donor = {
  _id: string;
  name: string;
  image?: string;
  bloodGroup: string;
  district: string;
  upazila: string;
  phone?: string;
};

const bloodGroups = [
  "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-",
];

const formatWhatsAppNumber = (phone: string) => {
  const digits = phone.replace(/\D/g, "");

  if (digits.startsWith("880")) return digits;
  if (digits.startsWith("0")) return `88${digits}`;
  if (digits.startsWith("1")) return `880${digits}`;

  return digits;
};

export default function SearchDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");

  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const [selectedDonor, setSelectedDonor] = useState<Donor | null>(null);

  const searchDonors = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const params = new URLSearchParams();

      if (bloodGroup) params.append("bloodGroup", bloodGroup);
      if (district.trim()) params.append("district", district.trim());
      if (upazila.trim()) params.append("upazila", upazila.trim());

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/donors/search?${params.toString()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to search donors.");
      }

      setDonors(data.donors || []);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
      setDonors([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F3EF] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <section className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#8E2337]">
            Find a lifesaver
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#35272A] sm:text-4xl">
            Find Blood Donors
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#8C7E79]">
            Search for blood donors by blood group and location.
            Every connection can help save a life.
          </p>
        </section>

        {/* Search Form */}
        <form
          onSubmit={searchDonors}
          className="rounded-2xl border border-[#EDE4DF] bg-white p-5 shadow-sm sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35272A]">
                Blood Group
              </label>

              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full rounded-xl border border-[#EDE4DF] bg-white px-4 py-3 text-sm text-[#625B57] outline-none focus:border-[#8E2337]"
              >
                <option value="">All Blood Groups</option>
                {bloodGroups.map((group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35272A]">
                District
              </label>

              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="Enter district"
                className="w-full rounded-xl border border-[#EDE4DF] px-4 py-3 text-sm outline-none focus:border-[#8E2337]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35272A]">
                Upazila
              </label>

              <input
                type="text"
                value={upazila}
                onChange={(e) => setUpazila(e.target.value)}
                placeholder="Enter upazila"
                className="w-full rounded-xl border border-[#EDE4DF] px-4 py-3 text-sm outline-none focus:border-[#8E2337]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-xl bg-[#8E2337] px-6 py-3 font-semibold text-white transition hover:bg-[#701B2B] disabled:opacity-60 sm:w-auto"
          >
            {loading ? "Searching..." : "Search Donors"}
          </button>
        </form>

        {/* Results */}
        {searched && (
          <section className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#35272A]">
                Search Results
              </h2>

              {!loading && !error && (
                <span className="text-sm text-[#8C7E79]">
                  {donors.length} donor(s) found
                </span>
              )}
            </div>

            {loading ? (
              <p className="py-12 text-center text-sm text-[#8C7E79]">
                Searching for donors...
              </p>
            ) : error ? (
              <p className="rounded-xl bg-red-50 p-5 text-center text-sm text-red-700">
                {error}
              </p>
            ) : donors.length === 0 ? (
              <div className="rounded-2xl border border-[#EDE4DF] bg-white px-5 py-12 text-center">
                <p className="text-lg font-semibold text-[#35272A]">
                  No donors found
                </p>
                <p className="mt-2 text-sm text-[#8C7E79]">
                  Try searching with different filters.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {donors.map((donor) => (
                  <div
                  key={donor._id}
                  onClick={() => setSelectedDonor(donor)}
                  className="cursor-pointer rounded-2xl border border-[#EDE4DF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                    <div className="flex items-center gap-4">
                      {donor.image ? (
                        <Image
                          src={donor.image}
                          alt={donor.name}
                          width={56}
                          height={56}
                          className="h-14 w-14 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F7E9EB] text-xl font-bold text-[#8E2337]">
                          {donor.name?.charAt(0).toUpperCase() || "D"}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[#35272A]">
                          {donor.name}
                        </h3>
                        <p className="text-xs text-[#8C7E79]">
                          {donor.upazila}, {donor.district}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE6] pt-4">
                      <span className="text-sm text-[#8C7E79]">
                        Blood Group
                      </span>

                      <span className="rounded-lg bg-[#F7E9EB] px-3 py-1.5 font-bold text-[#8E2337]">
                        {donor.bloodGroup}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
        {selectedDonor && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
    onClick={() => setSelectedDonor(null)}
  >
    <div
      className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setSelectedDonor(null)}
        className="absolute right-4 top-4 text-xl text-gray-500 hover:text-[#8E2337]"
        aria-label="Close modal"
      >
        &times;
      </button>

      <div className="text-center">
        {selectedDonor.image ? (
          <Image
            src={selectedDonor.image}
            alt={selectedDonor.name}
            width={100}
            height={100}
            className="mx-auto h-24 w-24 rounded-full object-cover"
          />
        ) : (
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#F7E9EB] text-3xl font-bold text-[#8E2337]">
            {selectedDonor.name.charAt(0).toUpperCase()}
          </div>
        )}

        <h2 className="mt-4 text-2xl font-bold text-[#35272A]">
          {selectedDonor.name}
        </h2>

        <span className="mt-3 inline-block rounded-lg bg-[#F7E9EB] px-5 py-2 text-lg font-bold text-[#8E2337]">
          {selectedDonor.bloodGroup}
        </span>
      </div>

      <div className="mt-7 space-y-4">
        <div className="rounded-xl bg-[#F7F3EF] p-4">
          <p className="text-xs text-[#8C7E79]">District</p>
          <p className="mt-1 font-semibold text-[#35272A]">
            {selectedDonor.district}
          </p>
        </div>

        <div className="rounded-xl bg-[#F7F3EF] p-4">
          <p className="text-xs text-[#8C7E79]">Upazila</p>
          <p className="mt-1 font-semibold text-[#35272A]">
            {selectedDonor.upazila}
          </p>
        </div>

        <div className="mt-6 border-t border-gray-200 pt-5">
  <h3 className="mb-3 font-semibold text-gray-800">
    Contact Information
  </h3>

  {selectedDonor.phone ? (
    <>
      <p className="mb-4 text-gray-600">
        Phone: {selectedDonor.phone}
      </p>

      <div className="flex flex-wrap gap-3">
        <Link
          href={`tel:${selectedDonor.phone}`}
          className="rounded-lg bg-[#8E2337] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#721C2D]"
        >
          Call Donor
        </Link>

        <Link
          href={`https://wa.me/${formatWhatsAppNumber(selectedDonor.phone)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-700"
        >
          WhatsApp
        </Link>
      </div>
    </>
  ) : (
    <p className="text-sm text-gray-500">
      This donor has not shared their phone number.
    </p>
  )}
</div>
      </div>
    </div>
  </div>
)}
      </div>
    </main>
  );
}
