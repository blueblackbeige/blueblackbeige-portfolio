import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import AboutSection from "@/components/AboutSection";
import HomeLocalSeoSection from "@/components/HomeLocalSeoSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Patna | Blue Black Beige",
  description:
    "Blue Black Beige is a digital marketing agency in Patna offering web and app development, SEO and performance marketing services across Bihar. Contact us.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Digital Marketing Agency in Patna | Blue Black Beige",
    description:
      "Blue Black Beige is a digital marketing agency in Patna offering web and app development, SEO and performance marketing services across Bihar.",
    url: "https://blueblackbeige.in/",
    type: "website",
    images: [
      {
        url: "/images/og-studio.png",
        width: 1200,
        height: 630,
        alt: "Blue Black Beige digital marketing agency in Patna",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Patna | Blue Black Beige",
    description:
      "Blue Black Beige is a digital marketing agency in Patna offering web and app development, SEO and performance marketing services across Bihar.",
    images: ["/images/og-studio.png"],
  },
};

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
      <TestimonialsSection />
      <FeaturedProjects />
      <HomeLocalSeoSection />
      <CTASection />
      <Footer />
    </main>
  );
}
