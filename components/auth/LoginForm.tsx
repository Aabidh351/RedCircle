"use client";

import { useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!email.trim() || !password) {
    toast.error("Please enter your email and password.");
    return;
  }

  try {
    setLoading(true);

    const { error } = await authClient.signIn.email({
      email: email.trim(),
      password,
    });

    if (error) {
      toast.error(error.message || "Login failed.");
      return;
    }

    // Verify that the session is available.
    const { data: session, error: sessionError } =
      await authClient.getSession();

    if (sessionError || !session) {
      toast.error("Login succeeded, but the session could not be loaded.");
      console.error("Session error:", sessionError);
      return;
    }

    toast.success("Welcome back!");

    router.replace("/dashboard");
    router.refresh();
  } catch (error) {
    console.error("Login error:", error);
    toast.error("Something went wrong. Please try again.");
  } finally {
    setLoading(false);
  }
};
  return (
    <form onSubmit={handleLogin} className="mt-8 space-y-5">
      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-[#35272A]"
        >
          Email address
        </label>

        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          autoComplete="email"
          required
          className="box-border w-full rounded-xl border border-[#E7DEDA] bg-[#FCFAF8] px-4 py-3 text-sm text-[#35272A] outline-none transition placeholder:text-[#A99D98] focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10"
        />
      </div>

      {/* Password */}
      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-semibold text-[#35272A]"
        >
          Password
        </label>

        <div className="relative w-full">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            className="box-border w-full rounded-xl border border-[#E7DEDA] bg-[#FCFAF8] px-4 py-3 pr-16 text-sm text-[#35272A] outline-none transition placeholder:text-[#A99D98] focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10"
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute inset-y-0 right-3 flex items-center justify-center text-xs font-semibold text-[#8E2337] hover:text-[#741B2D]"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-[#8E2337] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#741B2D] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
