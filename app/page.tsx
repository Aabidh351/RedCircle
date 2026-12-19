import ContactSection from "@/components/home/ContactSection";
import FeaturedRequests from "@/components/home/FeaturedRequests";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedRequests />
      <HowItWorks />
      <ContactSection />
    </main>
  );
}
