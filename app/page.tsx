import { LanguageProvider } from "@/components/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Story } from "@/components/Story";
import { Role } from "@/components/Role";
import { Guidelines } from "@/components/Guidelines";
import { ApplicationCTA } from "@/components/ApplicationCTA";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <LanguageProvider>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Story />
        <Role />
        <Guidelines />
        <ApplicationCTA />
        <FAQ />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
