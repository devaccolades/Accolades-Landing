import Image from "next/image";
import { EnquiryButton } from "../ui-ux/components/EnquiryProvider";

const reasons = [
  {
    title: "Business Focused Software Development",
    description:
      "We study your workflows and business priorities before planning CRM features, ensuring the proposed solution addresses your operational needs.",
    icon: "/crm/business-development.svg",
  },
  {
    title: "Marketing and Technology Under One Roof",
    description:
      "Our digital marketing and technology teams bring connected capabilities for CRM development, website integrations, lead management and sales processes.",
    icon: "/crm/marketing-technology.svg",
  },
  {
    title: "Experience Across Different Industries",
    description:
      "Established in 2012, Accolades Integrated has worked with businesses across real estate, healthcare, education, retail, hospitality and other sectors.",
    icon: "/crm/industry-experience.svg",
  },
  {
    title: "Connected Web and Software Capabilities",
    description:
      "Our services include CRM development, web applications, mobile applications, ERP systems and SaaS platforms, allowing businesses to explore related technology requirements.",
    icon: "/crm/connected-capabilities.svg",
  },
];

export default function WhyChoose() {
  return (
    <section
      aria-labelledby="crm-why-choose-title"
      className="bg-black text-white [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-14 sm:px-[8.25%] md:grid-cols-2 md:gap-[7%] md:py-20 lg:py-24">
        <div>
          <h2
            id="crm-why-choose-title"
            className="max-w-[558px] text-[clamp(32px,3.34vw,48px)] leading-none font-normal tracking-[-0.02em]"
          >
            Why Choose Accolades Integrated for CRM Development?
          </h2>
          <p className="mt-5 max-w-[480px] font-almarai text-[14px] leading-[1.56] tracking-[-0.02em] lg:text-[16px]">
            Accolades Integrated combines business understanding, web development
            and technology capabilities to create CRM solutions aligned with your
            operational requirements.
          </p>
          <EnquiryButton className="mt-8 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-[#ff6b3d] px-4 py-3 text-[14px] font-bold text-white transition-colors hover:bg-[#ed572a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:mt-[53px]">
            Talk to Our CRM Development Team
            <Image src="/crm/arrow-up-right.svg" alt="" width={16} height={16} className="shrink-0" />
          </EnquiryButton>
        </div>

        <ul className="m-0 list-none divide-y divide-white/15 p-0 font-almarai md:pt-3">
          {reasons.map((reason) => (
            <li key={reason.title} className="py-8 first:pt-0 last:pb-0">
              <div className="flex items-start gap-2.5">
                <Image
                  src={reason.icon}
                  alt=""
                  width={40}
                  height={40}
                  className="size-8 shrink-0 lg:size-10"
                />
                <h3 className="text-[18px] leading-[1.15] font-bold tracking-[-0.02em] lg:text-[24px]">
                  {reason.title}
                </h3>
              </div>
              <p className="mt-2.5 text-[14px] leading-[1.56] tracking-[-0.02em] lg:text-[16px]">
                {reason.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
