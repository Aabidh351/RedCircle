import FeaturedRequests from "@/components/home/FeaturedRequests";
import Hero from "@/components/home/Hero";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedRequests />
    </main>
  );
}
