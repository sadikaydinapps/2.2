import Navbar from '@/components/ui/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ReferencesSection from '@/components/sections/ReferencesSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import SectorsSection from '@/components/sections/SectorsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import WhyUsSection from '@/components/sections/WhyUsSection';
import StatsSection from '@/components/sections/StatsSection';
import CertificatesSection from '@/components/sections/CertificatesSection';
import TechSection from '@/components/sections/TechSection';
import GallerySection from '@/components/sections/GallerySection';
import TeamSection from '@/components/sections/TeamSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <ReferencesSection />
      <AboutSection />
      <ServicesSection />
      <SectorsSection />
      <ProcessSection />
      <WhyUsSection />
      <StatsSection />
      <CertificatesSection />
      <TechSection />
      <GallerySection />
      <TeamSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
