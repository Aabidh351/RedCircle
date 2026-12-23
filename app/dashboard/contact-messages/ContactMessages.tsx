"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type ContactMessage = {
  _id: string;
  name: string;
  email: string;
  message: string;
  status: "read" | "unread";
  createdAt: string;
};

export default function ContactMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    const fetchMessages = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          if (!ignore) {
            toast.error("Authentication failed. Please log in again.");
          }
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/admin/contact-messages`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          if (!ignore) {
            toast.error(result.message || "Failed to load messages.");
          }
          return;
        }

        if (!ignore) {
          setMessages(result.messages || []);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Fetching contact messages failed:", error);
          toast.error("Something went wrong while loading messages.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchMessages();

    return () => {
      ignore = true;
    };
  }, []);

  const updateStatus = async (
    id: string,
    status: "read" | "unread"
  ) => {
    setProcessingId(id);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/contact-messages/${id}/status`,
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
        toast.error(result.message || "Failed to update message.");
        return;
      }

      setMessages((previous) =>
        previous.map((message) =>
          message._id === id ? { ...message, status } : message
        )
      );

      toast.success(result.message);
    } catch (error) {
      console.error("Updating contact message failed:", error);
      toast.error("Something went wrong while updating.");
    } finally {
      setProcessingId(null);
    }
  };

  const deleteMessage = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    setProcessingId(id);

    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/contact-messages/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error(result.message || "Failed to delete message.");
        return;
      }

      setMessages((previous) =>
        previous.filter((message) => message._id !== id)
      );

      toast.success(result.message);
    } catch (error) {
      console.error("Deleting contact message failed:", error);
      toast.error("Something went wrong while deleting.");
    } finally {
      setProcessingId(null);
    }
  };

  const filteredMessages =
    activeFilter === "all"
      ? messages
      : messages.filter((message) => message.status === activeFilter);

  const unreadCount = messages.filter(
    (message) => message.status === "unread"
  ).length;

  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-[#8E2337]">
          ADMIN DASHBOARD
        </p>

        <h1 className="mt-2 text-2xl font-bold text-[#292524]">
          Contact Messages
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View and manage messages submitted through the contact form.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Messages</p>
          <p className="mt-2 text-2xl font-bold text-gray-800">
            {messages.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Unread Messages</p>
          <p className="mt-2 text-2xl font-bold text-[#8E2337]">
            {unreadCount}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["all", "unread", "read"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
              activeFilter === filter
                ? "bg-[#8E2337] text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-[#8E2337] hover:text-[#8E2337]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex min-h-60 items-center justify-center">
          <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="flex min-h-60 flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-5 text-center">
          <div className="mb-3 text-4xl">✉️</div>
          <h2 className="text-lg font-semibold text-gray-800">
            No {activeFilter === "all" ? "" : activeFilter + " "}messages
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Contact form submissions will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredMessages.map((message) => (
            <div
              key={message._id}
              className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-800">
                    {message.name}
                  </h2>
                  <a
                    href={`mailto:${message.email}`}
                    className="mt-1 inline-block text-sm text-[#8E2337] hover:underline"
                  >
                    {message.email}
                  </a>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    message.status === "unread"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {message.status}
                </span>
              </div>

              <div className="mt-5 rounded-lg bg-[#FDFBF8] p-4">
                <p className="whitespace-pre-wrap text-sm leading-7 text-gray-700">
                  {message.message}
                </p>
              </div>

              <p className="mt-4 text-xs text-gray-400">
                Received on:{" "}
                {new Date(message.createdAt).toLocaleString()}
              </p>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-5">
                <button
                  onClick={() =>
                    updateStatus(
                      message._id,
                      message.status === "unread" ? "read" : "unread"
                    )
                  }
                  disabled={processingId === message._id}
                  className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  {message.status === "unread"
                    ? "Mark as Read"
                    : "Mark as Unread"}
                </button>

                <button
                  onClick={() => deleteMessage(message._id)}
                  disabled={processingId === message._id}
                  className="rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
