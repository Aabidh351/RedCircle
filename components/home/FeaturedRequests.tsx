import Link from "next/link";

export default function FeaturedRequests() {
  return (
    <section className="bg-white px-5 py-15 md:py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#B93B50]">
              Make a difference
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#292321] sm:text-4xl">
              People are waiting for your help.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#817670]">
              Every blood donation request represents someone hoping for
              another chance. Explore requests and see where you can help.
            </p>
          </div>

          <Link
            href="/donation-requests"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#8E2337] transition-colors hover:text-[#731B2C]"
          >
            View all requests
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-[#E5D8D2] bg-[#FDFBF8] px-6 py-14 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8E2337]/10">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-7 w-7 text-[#8E2337]"
              aria-hidden="true"
            >
              <path
                d="M12 3v18M3 12h18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h3 className="mt-5 text-lg font-semibold text-[#292321]">
            Donation requests will appear here
          </h3>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#817670]">
            Once requests are available, you&apos;ll be able to explore people
            looking for blood donations in their communities.
          </p>

          <Link
            href="/donation-requests"
            className="mt-6 inline-flex rounded-lg bg-[#8E2337] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#731B2C]"
          >
            Explore donation requests
          </Link>
        </div>
      </div>
    </section>
  );
}
