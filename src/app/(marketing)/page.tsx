// src/app/(marketing)/page.tsx
import Hero from "./_sections/Hero";
import Stats from "./_sections/Stats";
import Features from "./_sections/Features";
import Testimonials from "./_sections/Testimonials";
import CTA from "./_sections/CTA";
import DashboardMockup from "./_sections/DashboardMockupWrapper";
import TrustedBySection from "./_sections/TrustedBySection";
import RevenueSection from "./_sections/RevenueSection";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Stats />
      <DashboardMockup />
      <TrustedBySection />
      <Features />
      <RevenueSection />
      <Testimonials />
      <CTA />
    </>
  );
}
