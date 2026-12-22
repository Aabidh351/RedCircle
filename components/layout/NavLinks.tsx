"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Find Donors", href: "/search-donors" },
];

export default function NavLinks() {
  const pathname = usePathname();

  const { data: session } = authClient.useSession();
  const isLoggedIn = !!session?.user;

  return (
    <div className="hidden items-center gap-2 rounded-full border border-[#EDE5DF] bg-white/70 p-1.5 md:flex">
      {[
          ...navLinks,
          ...(isLoggedIn ? [{ label: "Funding", href: "/funding" }] : []),
        ].map((link) => {
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "bg-[#8E2337] text-white shadow-sm"
                : "text-[#625B57] hover:bg-[#F7F3EF] hover:text-[#8E2337]"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
