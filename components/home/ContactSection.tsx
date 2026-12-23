
"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name")?.toString().trim();
    const email = formData.get("email")?.toString().trim();
    const message = formData.get("message")?.toString().trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to send your message.");
      }

      toast.success(data.message || "Your message has been sent!");
      form.reset();
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-white px-5 py-15 md:py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* Contact information */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#B93B50]">
              Get in touch
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#292321] sm:text-4xl">
              We&apos;re here to
              <span className="text-[#8E2337]"> help.</span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-8 text-[#817670]">
              Have a question, suggestion, or need assistance? Reach out to
              us. We&apos;d love to hear from you.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#8E2337]/10 text-[#8E2337]">
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                    <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-semibold text-[#292321]">Email us</h3>
                  <p className="mt-1 text-sm text-[#817670]">
                    Have a question? Send us an email.
                  </p>
                  <Link
                    href="mailto:contact@redcircle.com"
                    className="mt-2 inline-block text-sm font-semibold text-[#8E2337] hover:underline"
                  >
                    contact@redcircle.com
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#8E2337]/10 text-[#8E2337]">
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                    <path d="M7 3h3l2 5-2.2 1.5a14 14 0 0 0 4.7 4.7L16 12l5 2v3c0 1.1-.9 2-2 2A16 16 0 0 1 5 5c0-1.1.9-2 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-semibold text-[#292321]">Call us</h3>
                  <p className="mt-1 text-sm text-[#817670]">
                    We&apos;re happy to hear from you.
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#8E2337]">
                    Contact number coming soon
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-3xl border border-[#EDE5DF] bg-[#FDFBF8] p-6 shadow-sm sm:p-9">
            <h3 className="text-2xl font-bold text-[#292321]">
              Send us a message
            </h3>

            <p className="mt-2 text-sm text-[#817670]">
              Fill in the details below and we&apos;ll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-[#453B37]">
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#E5DCD5] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#B0A6A0] focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-[#453B37]">
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E5DCD5] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#B0A6A0] focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-[#453B37]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  maxLength={2000}
                  placeholder="How can we help you?"
                  className="w-full resize-none rounded-xl border border-[#E5DCD5] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#B0A6A0] focus:border-[#8E2337] focus:ring-2 focus:ring-[#8E2337]/10"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[#8E2337] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#731B2C] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending message..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
