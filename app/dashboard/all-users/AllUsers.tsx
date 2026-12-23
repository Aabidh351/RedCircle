"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type User = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: "donor" | "volunteer" | "admin";
  status: "active" | "blocked";
};

export default function AllUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const [selectedRoles, setSelectedRoles] = useState<Record<string, string>>({});
  const [currentUserId, setCurrentUserId] = useState("");

  const fetchUsers = useCallback(async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users${
          filter !== "all" ? `?status=${filter}` : ""
        }`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to fetch users.");
        return;
      }

      setUsers(result.users || []);
      setCurrentUserId(result.currentUserId);
    } catch (error) {
      console.error("Fetching users failed:", error);
      toast.error("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
  const getCurrentUser = async () => {
    try {
      const { data } = await authClient.token();

      if (data?.token) {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/auth/get-session`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (response.ok && result?.user?.id) {
          setCurrentUserId(result.user.id);
        }
      }
    } catch (error) {
      console.error("Fetching current user failed:", error);
    }
  };

  getCurrentUser();
}, []);

  useEffect(() => {
  const timer = setTimeout(() => {
    fetchUsers();
  }, 0);

  return () => clearTimeout(timer);
}, [fetchUsers]);

  const updateUserStatus = async (userId: string, status: "active" | "blocked") => {
    try {
      const { data } = await authClient.token();

      if (!data?.token) {
        toast.error("Authentication failed.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${userId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to update user.");
        return;
      }

      toast.success(result.message);
      fetchUsers();
    } catch (error) {
      console.error("Updating user status failed:", error);
      toast.error("Failed to update user.");
    }
  };

  const updateUserRole = async (
    userId: string,
    role: "donor" | "volunteer" | "admin"
  ) => {
    try {
      const { data } = await authClient.token();

      if (!data?.token) {
        toast.error("Authentication failed.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/users/${userId}/role`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({ role }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to update role.");
        return;
      }

      toast.success("User role updated successfully.");
      fetchUsers();
    } catch (error) {
      console.error("Updating user role failed:", error);
      toast.error("Failed to update role.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <section>
        <p className="text-sm font-medium text-[#8E2337]">
          Administration
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#35272A] sm:text-3xl">
          All Users
        </h2>

        <p className="mt-2 text-sm text-[#8C7E79]">
          Manage registered users, account status, and platform roles.
        </p>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {["all", "active", "blocked"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full px-5 py-2 text-sm font-semibold capitalize transition ${
              filter === item
                ? "bg-[#8E2337] text-white"
                : "border border-[#EDE4DF] bg-white text-[#8C7E79] hover:bg-[#F7E9EC]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Users */}
      <section className="overflow-hidden rounded-2xl border border-[#EDE4DF] bg-white shadow-sm">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
          </div>
        ) : users.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#8C7E79]">
            No users found.
          </p>
        ) : (
          
<div className="overflow-x-auto">
  <table className="w-full min-w-212.5 text-left">
    <thead className="bg-[#FDFBF8] text-xs uppercase tracking-wide text-[#8C7E79]">
      <tr>
        <th className="px-5 py-4">User</th>
        <th className="px-5 py-4">Role</th>
        <th className="px-5 py-4">Status</th>
        <th className="px-5 py-4">Actions</th>
      </tr>
    </thead>

    <tbody className="divide-y divide-[#F0EAE6]">
      {users.map((user) => (
        <tr key={user._id} className="transition hover:bg-[#FDFBF8]">
          <td className="px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F7E9EC] text-sm font-bold text-[#8E2337]">
                {user.image ? (
                  <Image
                    src={user.image}
                    alt={user.name}
                    width={40}
                    height={40}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  user.name?.charAt(0).toUpperCase() || "U"
                )}
              </div>

              <div>
                <p className="font-semibold text-[#35272A]">{user.name}</p>
                <p className="text-xs text-[#8C7E79]">{user.email}</p>
              </div>
            </div>
          </td>

          <td className="px-5 py-4">
            <select
              value={selectedRoles[user._id] ?? user.role}
              onChange={(e) =>
                setSelectedRoles((prev) => ({
                  ...prev,
                  [user._id]: e.target.value,
                }))
              }
              disabled={user._id === currentUserId}
              className="rounded-lg border border-[#E9DFDA] bg-white px-3 py-2 text-sm font-medium text-[#35272A] outline-none transition focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10 disabled:cursor-not-allowed disabled:bg-[#F7F3EF] disabled:opacity-60"
            >
              <option value="donor">Donor</option>
              <option value="volunteer">Volunteer</option>
              <option value="admin">Admin</option>
            </select>
          </td>

          <td className="px-5 py-4">
            <span
              className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                user.status === "blocked"
                  ? "bg-red-50 text-red-700"
                  : "bg-green-50 text-green-700"
              }`}
            >
              {user.status || "active"}
            </span>
          </td>

          <td className="px-5 py-4">
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  updateUserStatus(
                    user._id,
                    user.status === "blocked" ? "active" : "blocked"
                  )
                }
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  user.status === "blocked"
                    ? "bg-green-50 text-green-700 hover:bg-green-100"
                    : "bg-red-50 text-red-700 hover:bg-red-100"
                }`}
              >
                {user.status === "blocked" ? "Unblock" : "Block"}
              </button>

              <button
                onClick={() =>
                  updateUserRole(
                    user._id,
                    selectedRoles[user._id] as "donor" | "volunteer" | "admin"
                  )
                }
                disabled={
                  !selectedRoles[user._id] ||
                  selectedRoles[user._id] === user.role
                }
                className="rounded-lg bg-[#8E2337] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#741B2D] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
              >
                Save
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

        )}
      </section>

      <p className="text-xs text-[#A99D98]">
        Showing {users.length} users.
      </p>
    </div>
  );
}
