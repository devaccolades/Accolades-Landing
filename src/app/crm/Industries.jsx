import Image from "next/image";
import { Check } from "lucide-react";

const industries = [
  {
    title: "CRM for Real Estate Businesses",
    image: "/crm/house.png",
    imageClass: "w-[83%]",
    alt: "House with a key and property tag",
  },
  {
    title: "CRM for Healthcare Organisations",
    image: "/crm/hospital.png",
    imageClass: "w-[83%]",
    alt: "Hospital building",
  },
  {
    title: "CRM for Education and Training",
    image: "/crm/industry-education.png",
    imageClass: "w-[90%]",
    alt: "Teacher explaining shapes on a chalkboard",
  },
  {
    title: "CRM for Retail and Service Businesses",
    image: "/crm/blue-cart.png",
    imageClass: "w-full",
    alt: "Shopping cart filled with products",
  },
];

export default function Industries() {
  return (
    <section
      aria-labelledby="crm-industries-title"
      className="bg-[#edeef5] bg-[radial-gradient(#d7d9e0_1px,transparent_1px)] bg-size-[20px_20px] text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-[8%] lg:pt-[113px] lg:pb-[125px]">
        <div className="mx-auto max-w-[600px] text-center">
          <h2 id="crm-industries-title" className="text-[clamp(30px,3.34vw,48px)] leading-none font-normal tracking-[-0.02em]">
            <span className="bg-[linear-gradient(90deg,#91b4f4_0%,#76d2c0_32%,#fe9966_62%,#f392df_88%,#face55_100%)] bg-clip-text text-transparent">CRM</span>{" "}
            Software Solutions for Different Industries
          </h2>
          <p className="mx-auto mt-6 max-w-[574px] font-almarai text-[14px] leading-[1.56] tracking-[-0.02em] text-[#484848] lg:text-[16px]">
            Customer relationships are important across industries, but the information and processes involved are rarely identical. Custom CRM software allows organisations to prioritise the functions relevant to their business.
          </p>
        </div>

        <ul className="mt-10 grid list-none grid-cols-2 gap-x-5 gap-y-9 p-0 md:grid-cols-4 md:gap-x-8 lg:mt-[46px]">
          {industries.map((industry) => (
            <li key={industry.title} className="min-w-0">
              <div className="flex aspect-square items-center justify-center">
                <Image
                  src={industry.image}
                  alt={industry.alt}
                  width={292}
                  height={292}
                  sizes="(max-width: 767px) 43vw, (max-width: 1440px) 21vw, 292px"
                  className={`h-auto object-contain ${industry.imageClass}`}
                />
              </div>
              <div className="mt-3 flex items-center gap-2.5">
                <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#01ab85] text-white lg:size-8">
                  <Check className="size-4 lg:size-5" strokeWidth={3} />
                </span>
                <h3 className="text-[16px] leading-[1.12] font-normal tracking-[-0.02em] lg:text-[24px]">
                  {industry.title}
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
