import WorksExperience from "./WorksExperience";
import EnquiryProvider from "../ui-ux/components/EnquiryProvider";
import UpdatedFooter from "@/Layout/UpdatedFooter";

export const metadata = {
  title: "Our Works | Accolades Integrated",
  description: "Explore posters, campaigns, brand identities, packaging, website projects and digital marketing case studies from Accolades Integrated in Kochi and Mumbai.",
};

export default function OurWorksPage() {
  return (
    <EnquiryProvider>
      <div className="bg-[#f7f7f5] font-mont">
        <WorksExperience />
        <UpdatedFooter />
      </div>
    </EnquiryProvider>
  );
}
