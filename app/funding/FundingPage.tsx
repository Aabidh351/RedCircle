"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

type Funding = {
  _id: string;
  userName: string;
  amount: number;
  status: string;
  paymentDate?: string;
  createdAt: string;
};

export default function FundingPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const [fundings, setFundings] = useState<Funding[]>([]);
  const [amount, setAmount] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  // Redirect logged-out users.
  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [session, isPending, router]);

  // Fetch funding history.
  useEffect(() => {
    if (isPending || !session) return;

    const fetchFundings = async () => {
      try {
        const { data, error } = await authClient.token();

        if (error || !data?.token) {
          toast.error("Authentication failed. Please log in again.");
          return;
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/funding`,
          {
            headers: {
              Authorization: `Bearer ${data.token}`,
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Failed to load funding history.");
        }

        setFundings(result.fundings || []);
      } catch (error) {
        console.error("Fetching fundings failed:", error);
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to load funding history."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFundings();
  }, [session, isPending]);

  // Start SSLCommerz payment.
  const handlePayment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount < 10) {
      toast.error("Minimum funding amount is 10 BDT.");
      return;
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }

    try {
      setPaying(true);

      const { data, error } = await authClient.token();

      if (error || !data?.token) {
        throw new Error("Authentication failed. Please log in again.");
      }

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/funding/init`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`,
          },
          body: JSON.stringify({
            amount: numericAmount,
            phone,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to initiate payment.");
      }

      if (!result.gatewayUrl) {
        throw new Error("Payment gateway URL was not returned.");
      }

      window.location.href = result.gatewayUrl;
    } catch (error) {
      console.error("Payment initiation failed:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to initiate payment."
      );
      setPaying(false);
    }
  };

  if (isPending || !session) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#8E2337]/15 border-t-[#8E2337]" />
      </div>
    );
  }

  const totalFunding = fundings
    .filter((funding) => funding.status === "success")
    .reduce((total, funding) => total + Number(funding.amount), 0);

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-10">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8E2337]">
          Support RedCircle
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#292321] sm:text-4xl">
          Make a Difference
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Your contribution helps us connect more donors with people in need.
        </p>
      </div>

      {/* Total funding */}
      <section className="rounded-2xl bg-linear-to-r from-[#741C2D] to-[#A63B50] p-7 text-white shadow-sm sm:p-9">
        <p className="text-sm font-medium text-white/75">
          Your Total Contribution
        </p>
        <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
          ৳{totalFunding.toLocaleString("en-BD")}
        </h2>
        <p className="mt-3 text-sm text-white/75">
          Thank you for supporting our mission.
        </p>
      </section>

      {/* Funding form */}
      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#EDE5DF] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-bold text-[#292321]">
            Give Fund
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Choose an amount and complete your contribution securely.
          </p>

          <form onSubmit={handlePayment} className="mt-6 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#514743]">
                Funding Amount (BDT)
              </label>
              <input
                type="number"
                min="10"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full rounded-xl border border-[#EDE5DF] bg-[#FDFBF8] px-4 py-3.5 text-sm outline-none transition focus:border-[#8E2337] focus:bg-white focus:ring-4 focus:ring-[#8E2337]/5"
              />
              <p className="mt-1.5 text-xs text-gray-400">
                Minimum contribution: ৳10
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#514743]">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                className="w-full rounded-xl border border-[#EDE5DF] bg-[#FDFBF8] px-4 py-3.5 text-sm outline-none transition focus:border-[#8E2337] focus:bg-white focus:ring-4 focus:ring-[#8E2337]/5"
              />
            </div>

            <button
              type="submit"
              disabled={paying}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#8E2337] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#741C2D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {paying ? "Connecting to payment gateway..." : "Give Fund"}
            </button>
          </form>
        </div>

        {/* Payment information */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#EDE5DF] bg-[#FDFBF8] p-6 sm:p-8">
          <div>
            <h2 className="text-xl font-bold text-[#292321]">
              Secure Payment
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-500">
              Payments are processed through SSLCommerz. Your payment
              information is handled by the payment gateway.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-[#EDE5DF] bg-white p-5">
            <p className="text-sm font-semibold text-[#514743]">
              Every contribution matters.
            </p>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Thank you for helping RedCircle make blood donation more
              accessible.
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#8E2337]">
              Every drop connects a life.
            </p>
          </div>
        </div>
      </section>

      {/* Funding history */}
      <section className="overflow-hidden rounded-2xl border border-[#EDE5DF] bg-white shadow-sm">
        <div className="border-b border-[#F0EBE7] px-6 py-5 sm:px-8">
          <h2 className="text-xl font-bold text-[#292321]">
            Funding History
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your successful contributions.
          </p>
        </div>

        {loading ? (
          <div className="p-10 text-center text-sm text-gray-500">
            Loading funding history...
          </div>
        ) : fundings.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-semibold text-[#292321]">
              No funding records yet.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Your contributions will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left text-sm">
              <thead className="bg-[#FDFBF8] text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Amount</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Transaction ID</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EBE7]">
                {fundings.map((funding) => (
                  <tr key={funding._id}>
                    <td className="px-6 py-4 font-bold text-[#292321]">
                      ৳{Number(funding.amount).toLocaleString("en-BD")}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(
                        funding.paymentDate || funding.createdAt
                      ).toLocaleDateString("en-BD")}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {funding._id}
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        Successful
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
