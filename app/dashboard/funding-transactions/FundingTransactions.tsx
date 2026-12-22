"use client";

import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type Funding = {
  _id: string;
  tranId: string;
  userName: string;
  userEmail: string;
  amount: number;
  currency: string;
  status: "success" | "pending" | "failed" | "canceled";
  createdAt: string;
  paymentDate?: string;
  bankTranId?: string;
};

export default function FundingTransactions() {
  const [fundings, setFundings] = useState<Funding[]>([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const fetchFundings = useCallback(async () => {
    try {
      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        toast.error("Authentication failed. Please log in again.");
        return;
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/funding/admin/transactions`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to fetch funding transactions."
        );
      }

      setFundings(result.fundings || []);
    } catch (error) {
      console.error("Fetching funding transactions failed:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to fetch funding transactions."
      );
    } finally {
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    const timer = setTimeout(() => {
      fetchFundings();
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchFundings]);


  const formatDate = (date?: string) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyle = (status: Funding["status"]) => {
    switch (status) {
      case "success":
        return "bg-green-50 text-green-700";
      case "pending":
        return "bg-yellow-50 text-yellow-700";
      case "failed":
        return "bg-red-50 text-red-700";
      case "canceled":
        return "bg-gray-100 text-gray-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const totalSuccessful = fundings
    .filter((funding) => funding.status === "success")
    .reduce((total, funding) => total + Number(funding.amount), 0);

  const totalPages = Math.ceil(fundings.length / ITEMS_PER_PAGE);
  const currentFundings = fundings.slice(
  (currentPage - 1) * ITEMS_PER_PAGE,
  currentPage * ITEMS_PER_PAGE
    );

  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <section>
        <p className="text-sm font-medium text-[#8E2337]">
          Administration
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#35272A] sm:text-3xl">
          Funding Transactions
        </h2>

        <p className="mt-2 text-sm text-[#8C7E79]">
          Monitor contributions and view donor payment details.
        </p>
      </section>

      {/* Summary */}
      <section className="rounded-2xl border border-[#EDE4DF] bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-[#8C7E79]">
          Total Successful Funding
        </p>

        <h3 className="mt-2 text-3xl font-bold text-[#8E2337]">
          ৳{totalSuccessful.toLocaleString("en-BD")}
        </h3>

        <p className="mt-2 text-xs text-[#A99D98]">
          From {fundings.filter((item) => item.status === "success").length} successful transactions
        </p>
      </section>

      {/* Transactions Table */}
      <section className="overflow-hidden rounded-2xl border border-[#EDE4DF] bg-white shadow-sm">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#8E2337]/20 border-t-[#8E2337]" />
          </div>
        ) : fundings.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#8C7E79]">
            No funding transactions found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-237.5 text-left">
              <thead className="bg-[#FDFBF8] text-xs uppercase tracking-wide text-[#8C7E79]">
                <tr>
                  <th className="px-5 py-4">Donor</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Payment Date</th>
                  <th className="px-5 py-4">Transaction ID</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0EAE6]">
                {currentFundings.map((funding) => (
                  <tr
                    key={funding._id}
                    className="transition hover:bg-[#FDFBF8]"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[#35272A]">
                        {funding.userName || "Unknown"}
                      </p>
                      <p className="text-xs text-[#8C7E79]">
                        {funding.userEmail}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#35272A]">
                      ৳{Number(funding.amount).toLocaleString("en-BD")}
                    </td>

                    <td className="px-5 py-4 text-sm text-[#625B57]">
                      {formatDate(funding.paymentDate)}
                    </td>

                    <td className="px-5 py-4 text-xs text-[#8C7E79]">
                      {funding.tranId}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${statusStyle(
                          funding.status
                        )}`}
                      >
                        {funding.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {!loading && fundings.length > ITEMS_PER_PAGE && (
  <div className="flex flex-wrap items-center justify-between gap-4">
    <p className="text-sm text-[#8C7E79]">
      Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
      {Math.min(currentPage * ITEMS_PER_PAGE, fundings.length)} of{" "}
      {fundings.length} transactions
    </p>

    <div className="flex items-center gap-2">
      <button
        onClick={() => setCurrentPage((prev) => prev - 1)}
        disabled={currentPage === 1}
        className="rounded-lg border border-[#EDE4DF] bg-white px-4 py-2 text-sm font-semibold text-[#625B57] transition hover:bg-[#F7F3EF] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Previous
      </button>

      <span className="px-2 text-sm font-medium text-[#625B57]">
        {currentPage} / {totalPages}
      </span>

      <button
        onClick={() => setCurrentPage((prev) => prev + 1)}
        disabled={currentPage === totalPages}
        className="rounded-lg border border-[#EDE4DF] bg-white px-4 py-2 text-sm font-semibold text-[#625B57] transition hover:bg-[#F7F3EF] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
      </button>
    </div>
  </div>
)}

      <p className="text-xs text-[#A99D98]">
  Showing {currentFundings.length} transactions on this page.
  Total: {fundings.length}.
</p>
    </div>
  );
}
