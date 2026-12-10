import type { Metadata } from "next";
import AboutSection from "@/components/sections/About";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import LogoBanner from "@/components/sections/LogoBanner";
import ServicesSection from "@/components/sections/Services";
import ProjectsSection from "@/components/sections/Projects";
import TestimonialsSection from "@/components/sections/Testimonials";
import ReviewsSection from "@/components/sections/Reviews";
import TeamSection from "@/components/sections/Team";
import FooterSection from "@/components/layout/Footer";
import ContactSection from "@/components/sections/Contact";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Rebuild once a day so the "time ago" dates on review cards stay correct.
export const revalidate = 86400;

export default function HeroPage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <AboutSection />
        <LogoBanner />
        <ReviewsSection />
        <ProjectsSection />
        <ServicesSection />
        <TestimonialsSection />
        <TeamSection />
        <ContactSection />
        <FooterSection />
      </main>
    </>
  );
}
