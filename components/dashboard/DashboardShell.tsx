"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

const navigation = {
  donor: [
    { label: "Overview", href: "/dashboard", icon: "▦" },
    { label: "My Requests", href: "/dashboard/my-donation-requests", icon: "♡" },
    { label: "Create Request", href: "/dashboard/create-donation-request", icon: "+" },
    { label: "Become a Volunteer", href: "/dashboard/become-volunteer", icon: "♥" },
    { label: "My Profile", href: "/dashboard/profile", icon: "♙" },
  ],
  volunteer: [
    { label: "Overview", href: "/dashboard", icon: "▦" },
    { label: "All Requests", href: "/dashboard/all-blood-donation-request", icon: "♡" },
    { label: "My Profile", href: "/dashboard/profile", icon: "♙" },
  ],
  admin: [
  { label: "Overview", href: "/dashboard", icon: "▦" },
  { label: "All Users", href: "/dashboard/all-users", icon: "♙" },
  { label: "Volunteer Applications", href: "/dashboard/volunteer-applications", icon: "♙" },
  { label: "Contact Messages", href: "/dashboard/contact-messages", icon: "✉" },
  { label: "All Requests", href: "/dashboard/all-blood-donation-request", icon: "♡" },
  { label: "Funding Transactions", href: "/dashboard/funding-transactions", icon: "৳" },
  { label: "My Profile", href: "/dashboard/profile", icon: "⚙" },
],
};

export default function DashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const role =
    (user as typeof user & { role?: string })?.role || "donor";

  const menu =
    navigation[role as keyof typeof navigation] || navigation.donor;

  const initials =
    user?.name
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "RC";

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    const { error } = await authClient.signOut();

    if (error) {
      toast.error("Unable to log out. Please try again.");
      return;
    }

    toast.success("Logged out successfully!");
    closeMenu();
    router.replace("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F5F3] lg:flex">

      {/* Mobile Overlay */}
      {menuOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
      style={{ height: "stretch" }}
        className={`fixed inset-y-0 left-0 z-50 w-[min(18rem,85vw)] flex-col bg-[#35121B] text-white transition-transform duration-300 lg:sticky lg:top-0 lg:z-10 lg:h-screen lg:w-72 lg:shrink-0 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="mb-6 flex items-center justify-between px-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white/40">
              Menu
            </p>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="rounded-lg px-2 py-1 text-xl text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            >
              ×
            </button>
          </div>

          <nav className="space-y-1">
            {menu.map((item) => {
              const active =
                item.href === "/dashboard"
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#592633] text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex h-6 w-6 items-center justify-center text-lg">
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Section */}
        <div className="shrink-0 border-t border-white/10 p-4 md:mt-65">
          <Link
            href="/dashboard/profile"
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-white/10"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F3E2E5] text-sm font-bold text-[#8E2337]">
              {user?.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "User"}
                  width={40}
                  height={40}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name || "RedCircle User"}
              </p>
              <p className="truncate text-xs capitalize text-white/50">
                {role}
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <span className="text-lg">↪</span>
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1">

        {/* Dashboard Header */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#EAE5E1] bg-white px-4 sm:h-20 sm:px-8">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="shrink-0 rounded-lg p-2 text-xl text-[#35121B] hover:bg-[#F7F1F2] lg:hidden"
            >
              ☰
            </button>

            <div className="min-w-0">
              <h1 className="text-base font-semibold text-[#35272A] sm:text-lg">
                Dashboard
              </h1>
              <p className="hidden text-xs text-[#8C7E79] sm:block">
                Manage your RedCircle account
              </p>
            </div>
          </div>

          <div className="hidden text-sm text-[#8C7E79] sm:block">
            Every drop connects a life.
          </div>
        </header>

        {/* Page Content */}
        <main className="min-w-0 px-4 py-5 sm:px-6 sm:py-6 lg:px-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
