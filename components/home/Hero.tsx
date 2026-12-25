import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F7F3EF]">
      {/* Full-section background image */}
      <Image
        src="/images/hero-blood-donation.png"
        alt=""
        fill 
        loading="eager"
        sizes="100vw"
        className="pointer-events-none -z-10 object-fill"
      />

      {/* Subtle overlay for text readability */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#F7F3EF] via-[#F7F3EF]/30 to-[#F7F3EF]/10" />

      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#EBD8D8]/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-170 max-w-7xl items-center px-5 py-10 sm:px-8 md:py-11.5 lg:py-10 lg:px-10">
        {/* Left content */}
        <div className="max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E8D5D3] bg-white/70 px-4 py-2 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-[#B93B50]" />
            <span className="text-xs font-semibold uppercase tracking-[0.13em] text-[#8E2337]">
              Connecting donors. Saving lives.
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-[1.12] tracking-[-0.045em] text-[#292321] sm:text-6xl lg:text-[68px]">
            Your one
            <br />
            donation can
            <br />
            <span className="text-[#8E2337]">mean everything.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#746B66] sm:text-lg">
            A little of your time can give someone another chance at life.
            Find people who need blood, connect with donors, and make a
            difference when it matters most.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#8E2337] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#8E2337]/15 transition-all hover:-translate-y-1 hover:bg-[#731B2C] hover:shadow-xl"
            >
              Become a donor
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              href="/search-donors"
              className="inline-flex items-center justify-center rounded-xl border border-[#DCCBC5] bg-white/80 px-7 py-4 text-sm font-semibold text-[#453B37] transition-all hover:border-[#8E2337] hover:text-[#8E2337]"
            >
              Find blood donors
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-4 border-t border-[#E5DCD5] pt-7">
            <div className="flex -space-x-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F7F3EF] bg-[#D9B7A8] text-xs font-bold text-[#593D35]">
                A+
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F7F3EF] bg-[#E8C9C5] text-xs font-bold text-[#783D45]">
                O+
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F7F3EF] bg-[#C9D2C5] text-xs font-bold text-[#405344]">
                B+
              </span>
            </div>

            <p className="text-sm leading-6 text-[#746B66]">
              <span className="font-semibold text-[#292321]">
                Be someone&apos;s reason to smile.
              </span>
              <br />
              Every donation matters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
