
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F3EF]">
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#EBD8D8]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#E9D9C9]/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2 lg:gap-16 lg:px-10">
        {/* Left content */}
        <div className="max-w-xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E8D5D3] bg-white/70 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#B93B50]" />
            <span className="text-xs font-semibold uppercase tracking-[0.13em] text-[#8E2337]">
              Connecting donors. Saving lives.
            </span>
          </div>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-[-0.045em] text-[#292321] sm:text-6xl lg:text-[68px]">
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
                Be someone's reason to smile.
              </span>
              <br />
              Every donation matters.
            </p>
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-[530px]">
          <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-[#DCC9C1]" />
          <div className="absolute -bottom-7 -left-7 h-36 w-36 rounded-full bg-[#E9DAD3]/60" />

          <div className="relative overflow-hidden rounded-[30px] border border-white/80 bg-[#EDE2DC] p-5 shadow-[0_25px_70px_rgba(70,40,35,0.12)] sm:p-8">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#DCC1B9]/50" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E2337]">
                  The power of giving
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#342A27]">
                  One community.
                  <br />
                  Countless lives.
                </h2>
              </div>

              <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#8E2337]">
                RedCircle
              </span>
            </div>

            <div className="relative my-9 flex min-h-[260px] items-center justify-center">
              <div className="absolute h-60 w-60 rounded-full border border-[#CDAEA5]/60" />
              <div className="absolute h-48 w-48 rounded-full border border-[#CDAEA5]/70" />
              <div className="absolute h-36 w-36 rounded-full bg-[#8E2337] shadow-[0_20px_45px_rgba(142,35,55,0.25)]" />

              <svg
                viewBox="0 0 100 100"
                className="relative h-24 w-24 text-white"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M50 9C50 9 19 44 19 64a31 31 0 0 0 62 0C81 44 50 9 50 9Z"
                  fill="currentColor"
                />
                <path
                  d="M50 43v34M33 60h34"
                  stroke="#8E2337"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>

              <div className="absolute left-0 top-5 rounded-2xl bg-white px-4 py-3 shadow-lg shadow-[#6B4940]/10">
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#8B817C]">
                  Your kindness
                </p>
                <p className="mt-1 text-sm font-bold text-[#342A27]">
                  Makes a difference
                </p>
              </div>

              <div className="absolute bottom-3 right-0 rounded-2xl bg-white px-4 py-3 shadow-lg shadow-[#6B4940]/10">
                <p className="text-[10px] font-medium uppercase tracking-wider text-[#8B817C]">
                  A simple act
                </p>
                <p className="mt-1 text-sm font-bold text-[#8E2337]">
                  A precious gift
                </p>
              </div>
            </div>

            <div className="relative rounded-2xl bg-white/75 p-5">
              <p className="text-sm font-semibold text-[#342A27]">
                Ready to make an impact?
              </p>
              <p className="mt-1 text-xs leading-5 text-[#817670]">
                Take the first step towards helping someone in need.
              </p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#E9DDD8]">
                <div className="h-full w-3/4 rounded-full bg-[#B93B50]" />
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 left-5 rounded-xl border border-[#EFE5DF] bg-white px-4 py-3 shadow-xl shadow-[#4B3028]/10 sm:left-10">
            <p className="text-xs font-semibold text-[#8E2337]">
              Give blood.
            </p>
            <p className="text-sm font-bold text-[#342A27]">
              Give hope.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
