import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HotelsSection } from "@/components/HotelsSection";
import { HowItWorks } from "@/components/HowItWorks";
import { PackagesSection } from "@/components/PackagesSection";
import { EnquiryModal } from "@/components/EnquiryModal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { JsonLdScript, homeJsonLd } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLdScript data={homeJsonLd()} />
      <Header />
      <main id="main">
        <HeroSection />
        <PackagesSection />
        <HotelsSection />
        <WhyChooseUs />
        <HowItWorks />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
      <EnquiryModal />
    </>
  );
}
