import LoginForm from "@/components/auth/LoginForm";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <main className="min-h-[80vh] md:min-h-screen bg-[#F7F3EF] px-5 py-12">
      <div className="mx-auto grid md:min-h-[calc(100vh-6rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-lg lg:grid-cols-2">

        {/* Left Side */}
        <section className="hidden flex-col justify-center bg-[#8E2337] p-12 text-white md:flex">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Every drop connects a life
          </p>

          <h1 className="max-w-md text-5xl font-bold leading-tight">
            Welcome back to RedCircle.
          </h1>

          <p className="mt-5 max-w-md leading-7 text-white/80">
            Your kindness can save lives. Sign in to continue connecting
            with people who need your help.
          </p>
        </section>

        {/* Right Side */}
        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-[#35272A]">
              Welcome back!
            </h2>

            <p className="mt-2 text-sm text-[#756A67]">
              Enter your credentials to access your account.
            </p>

            <LoginForm />

            <p className="mt-8 text-center text-sm text-[#756A67]">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-[#8E2337] hover:underline"
              >
                Create account
              </Link>
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}
