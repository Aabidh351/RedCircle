
import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#F7F3EF] px-5 py-12">
      <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl overflow-hidden rounded-3xl bg-white shadow-lg lg:grid-cols-2">
        <section className="hidden flex-col justify-center bg-[#8E2337] p-12 text-white lg:flex">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
            Every drop connects a life
          </p>

          <h1 className="max-w-md text-5xl font-bold leading-tight">
            Be someone&apos;s reason to live.
          </h1>

          <p className="mt-5 max-w-md leading-7 text-white/80">
            Join RedCircle and connect with people who need your help.
            A small act of kindness can make a lifetime of difference.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-[#35272A]">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-[#756A67]">
              Fill in your details to join the RedCircle community.
            </p>

            <RegisterForm />
          </div>
        </section>
      </div>
    </main>
  );
}
