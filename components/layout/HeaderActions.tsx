"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function HeaderActions() {
  const { data: session, isPending } = authClient.useSession();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const user = session?.user;

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isPending) {
    return <div className="h-10 w-28" />;
  }

  if (!user) {
    return (
      <div className="hidden items-center gap-5 sm:flex">
        <Link
          href="/login"
          className="text-sm font-semibold text-[#403936] transition-colors hover:text-[#8E2337]"
        >
          Log in
        </Link>

        <Link
          href="/register"
          className="rounded-lg bg-[#8E2337] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#731B2C] hover:shadow-md"
        >
          Become a donor
        </Link>
      </div>
    );
  }

  return (
    <div className="relative hidden sm:block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-[#EDE5DF] bg-white p-1.5 pr-3 transition hover:bg-[#F7F3EF]"
        aria-expanded={isOpen}
      >
        {user.image ? (
          <Image
            src={user.image}
            alt={user.name || "User"}
            width={36}
            height={36}
            unoptimized
            className="h-9 w-9 rounded-full object-cover"
          />
        ) : (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8E2337] text-sm font-bold text-white">
            {user.name?.charAt(0).toUpperCase() || "U"}
          </div>
        )}

        <span className="max-w-28 truncate text-sm font-semibold text-[#403936]">
          {user.name}
        </span>

        <span className="text-xs text-gray-500">▼</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-14 z-50 w-52 rounded-xl border border-[#EDE5DF] bg-white p-2 shadow-xl">
          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-[#F7F3EF] hover:text-[#8E2337]"
          >
            Dashboard
          </Link>

          <Link
            href="/dashboard/profile"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-[#F7F3EF] hover:text-[#8E2337]"
          >
            My Profile
          </Link>

          <div className="my-1 border-t border-[#EDE5DF]" />

          <button
            onClick={handleLogout}
            className="w-full rounded-lg px-4 py-3 text-left text-sm font-semibold text-[#8E2337] hover:bg-[#F7F3EF]"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}