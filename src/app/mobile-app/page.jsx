import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import TechnologiesSection from "./TechnologiesSection";
import IndustriesSection from "./IndustriesSection";
import EnquiryProvider from "../ui-ux/components/EnquiryProvider";

export const metadata = {
  title: "Mobile App Development Company | Accolades Integrated",
  description: "Build mobile apps that move your business forward with Accolades Integrated. Discuss your iOS, Android or cross-platform app idea with our team.",
};

export default function MobileAppPage() {
  return (
    <EnquiryProvider>
      <main className="font-mont">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <TechnologiesSection />
        <IndustriesSection />
      </main>
    </EnquiryProvider>
  );
}
