
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Donation Requests", href: "/donation-requests" },
  { label: "Find Donors", href: "/search-donors" },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleLogout = async () => {
    await authClient.signOut();
    setIsOpen(false);
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#EDE5DF] bg-white px-3 text-[#292321] shadow-sm transition hover:bg-[#F7F3EF]"
      >
        {isOpen ? (
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}

        {!isPending && user && (
          <>
            <span className="h-7 w-px bg-[#EDE5DF]" />

            {user.image ? (
              <Image
                src={user.image}
                alt={user.name || "User"}
                width={32}
                height={32}
                unoptimized
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8E2337] text-sm font-bold text-white">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </span>
            )}
          </>
        )}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute right-0 top-14 z-50 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-[#EDE5DF] bg-white shadow-xl">
            <div className="p-2">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href + "/"));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#F7F3EF] text-[#8E2337]"
                        : "text-[#625B57] hover:bg-[#F7F3EF] hover:text-[#8E2337]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-[#EDE5DF]" />

            {user ? (
              <>
                <div className="flex items-center gap-3 px-4 py-3">
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || "User"}
                      width={40}
                      height={40}
                      unoptimized
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8E2337] text-sm font-bold text-white">
                      {user.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#292321]">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-gray-500">
                      {user.email}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#EDE5DF]" />

                <div className="p-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-[#625B57] transition hover:bg-[#F7F3EF] hover:text-[#8E2337]"
                  >
                    Dashboard
                  </Link>

                  <Link
                    href="/dashboard/profile"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-[#625B57] transition hover:bg-[#F7F3EF] hover:text-[#8E2337]"
                  >
                    My Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="w-full rounded-lg px-4 py-3 text-left text-sm font-semibold text-[#8E2337] transition hover:bg-[#F7F3EF]"
                  >
                    Log out
                  </button>
                </div>
              </>
            ) : (
              <div className="p-2">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#625B57] hover:bg-[#F7F3EF]"
                >
                  Log in
                </Link>

                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm font-semibold text-[#8E2337] hover:bg-[#F7F3EF]"
                >
                  Become a donor
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
