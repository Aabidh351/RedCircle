import Image from "next/image";
import Link from "next/link";
import CurrentYear from "./CurrentYear";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Donation Requests", href: "/donation-requests" },
      { label: "Find Donors", href: "/search-donors" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: "/login" },
      { label: "Register as a Donor", href: "/register" },
      { label: "Dashboard", href: "/dashboard" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#241C1D] text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-8 md:pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo-vertical.png"
                alt="RedCircle"
                width={190}
                height={70}
                className="h-auto w-30 md:w-42.5"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
              Connecting blood donors with people in need. Together, we can
              build a community where every drop makes a difference.
            </p>

            <p className="mt-5 text-sm font-semibold tracking-wide text-[#E5A4AC]">
              Every drop connects a life.
            </p>
          </div>

          {/* Navigation */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
                {group.title}
              </h3>

              <ul className="mt-6 space-y-4">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 transition-colors hover:text-[#E5A4AC]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">
            © <CurrentYear /> RedCircle. All rights reserved.
          </p>

          <p className="text-xs text-white/50">
            Made with care, for those who need it most.
          </p>
        </div>
      </div>
    </footer>
  );
}
