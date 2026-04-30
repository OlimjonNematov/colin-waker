import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Services } from "@/components/Services";
import { WhyUs } from "@/components/WhyUs";
import { Process } from "@/components/Process";
import { EnergyBanner } from "@/components/EnergyBanner";
import { Testimonials } from "@/components/Testimonials";
import { ServiceArea } from "@/components/ServiceArea";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { MobileCTA } from "@/components/MobileCTA";
import { ScrollAnimations } from "@/components/ScrollAnimations";

export default function Page() {
  return (
    <>
      <ScrollAnimations />
      <Header />
      <main className="pb-20 lg:pb-0">
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <Process />
        <EnergyBanner />
        <Testimonials />
        <ServiceArea />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
      <MobileCTA />
    </>
  );
}
