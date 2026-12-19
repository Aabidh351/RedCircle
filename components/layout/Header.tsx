
import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#EDE5DF] bg-[#FDFBF8]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8E2337] text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path
                d="M12 21s-7.5-4.5-7.5-11A4.5 4.5 0 0 1 12 7.3 4.5 4.5 0 0 1 19.5 10C19.5 16.5 12 21 12 21Z"
                fill="currentColor"
              />
              <path
                d="M12 9v6M9 12h6"
                stroke="#8E2337"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <span className="text-[23px] font-bold tracking-tight text-[#292321]">
            Red<span className="text-[#8E2337]">Circle</span>
          </span>
        </Link>

        <NavLinks />

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/login"
            className="hidden text-sm font-semibold text-[#403936] transition-colors hover:text-[#8E2337] sm:block"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-[#8E2337] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#731B2C] hover:shadow-md sm:px-5"
          >
            Become a donor
          </Link>
        </div>
      </nav>
    </header>
  );
}
