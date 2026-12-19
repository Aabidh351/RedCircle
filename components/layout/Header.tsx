
import Image from "next/image";
import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#EDE5DF] bg-[#FDFBF8]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="RedCircle homepage">
          <Image
            src="/images/logo-horizontal.png"
            alt="RedCircle"
            width={190}
            height={70}
            priority
            className="h-auto w-[150px] sm:w-[180px]"
          />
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
