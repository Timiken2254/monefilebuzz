import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import TrustStrip from "@/components/landing/TrustStrip";
import FeatureSections from "@/components/landing/FeatureSections";
import HowItWorks from "@/components/landing/HowItWorks";
import EarningsSection from "@/components/landing/EarningsSection";
import WhoItsFor from "@/components/landing/WhoItsFor";
import PricingSection from "@/components/landing/PricingSection";
import NewsletterSection from "@/components/landing/NewsletterSection";
import FAQSection from "@/components/landing/FAQSection";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustStrip />
      <FeatureSections />
      <HowItWorks />
      <EarningsSection />
      <WhoItsFor />
      <PricingSection />
      <NewsletterSection />
      <FAQSection />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default Index;
