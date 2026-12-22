import Chatbot from "@/components/Chatbot";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RedCircle | Blood Donation Platform",
    template: "%s | RedCircle",
  },
  description:
    "RedCircle connects blood donors with people in need. Every drop connects a life.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <Toaster position="top-right" richColors />
        <Chatbot />
        </body>
    </html>
  );
}
