import Image from "next/image";
import Link from "next/link";
import NavLinks from "./NavLinks";
import MobileNav from "./MobileNav";
import HeaderActions from "./HeaderActions";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#EDE5DF] bg-[#FDFBF8]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" aria-label="RedCircle homepage">
          <Image
            src="/images/logo-horizontal.png"
            alt="RedCircle"
            width={190}
            height={70}
            priority
            className="h-auto w-37.5 sm:w-45"
          />
        </Link>

        <NavLinks />

        <div className="flex items-center gap-3 sm:gap-5">
          <HeaderActions />
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
