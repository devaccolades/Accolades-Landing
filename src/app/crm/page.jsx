import HeroSection from "./HeroSection";
import OverviewServices from "./OverviewServices";
import WhyChoose from "./WhyChoose";
import Industries from "./Industries";
import Features from "./Features";
import Locations from "./Locations";
import DevelopmentProcess from "./DevelopmentProcess";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";
import EnquiryProvider from "../ui-ux/components/EnquiryProvider";
import UpdatedFooter from "@/Layout/UpdatedFooter";

export const metadata = {
  title: "Custom CRM Software Development in Kochi & Mumbai | Accolades Integrated",
  description:
    "Custom CRM software development by Accolades Integrated in Kochi and Mumbai. Connect customer information, sales activities and business workflows in one system.",
};

export default function CrmPage() {
  return (
    <EnquiryProvider>
    <main className="bg-[#eeeef4] font-mont">
      <HeroSection />
      <OverviewServices />
      <WhyChoose />
      <Industries />
      <Features />
      <Locations />
      <DevelopmentProcess />
      <FaqSection />
      <ContactSection />
      <div className="bg-white">
        <UpdatedFooter />
      </div>
    </main>
    </EnquiryProvider>
  );
}
