import Image from "next/image";
import { Target, LayoutGrid, Layers, MessageCircle } from "lucide-react";

const reasons = [
  {
    title: "Business-First Development",
    description: "We begin by understanding the problem your application must solve. This helps prioritise useful features instead of building functionality without a defined purpose.",
    icon: Target,
    background: "bg-[#e5f5ec]",
    iconColor: "text-[#009e66]",
  },
  {
    title: "Integrated Digital Expertise",
    description: "Accolades brings digital, creative, and web capabilities together. This provides a broader perspective on user experience, branding, product communication, and digital product development.",
    icon: LayoutGrid,
    background: "bg-[#e4eef9]",
    iconColor: "text-[#286bce]",
  },
  {
    title: "Flexible, Scalable Architecture",
    description: "We consider future functionality, changing user needs, and integrations during technical planning. Our approach aims to support scalable mobile app development without unnecessary complexity.",
    icon: Layers,
    background: "bg-[#efe6fc]",
    iconColor: "text-[#8257e8]",
  },
  {
    title: "Clear Communication",
    description: "Defined milestones, structured reviews, and regular feedback help businesses stay involved throughout the application development journey.",
    icon: MessageCircle,
    background: "bg-[#fceaf2]",
    iconColor: "text-[#ed4785]",
  },
];

export default function WhyChooseSection() {
  return (
    <section aria-labelledby="mobile-app-why-title" className="bg-white font-mont text-[#182326]">
      <div className="mx-auto grid max-w-[1440px] gap-9 px-6 py-14 sm:px-[4.2%] lg:grid-cols-[0.78fr_1fr] lg:gap-[4%] lg:py-20">
        <div data-scroll-reveal className="min-w-0">
          <span className="inline-block rounded-full bg-[#e2f0f2] px-3 py-1 text-[10px] font-medium leading-tight text-[#007b89] lg:text-[12px]">why accolades</span>
          <h2 id="mobile-app-why-title" className="mt-5 max-w-[510px] text-[clamp(32px,4.2vw,60px)] leading-[1.05] font-normal tracking-[-0.045em]">
            Why Choose <span className="block text-[#007b89]">Accolades Integrated?</span>
          </h2>
          <p className="mt-6 max-w-[550px] text-[14px] leading-[1.65] text-[#61757e] lg:text-[17px]">
            A mobile application requires more than functional code. It needs clear planning, thoughtful design, dependable technology, and ongoing improvement.
          </p>
          <div className="relative mt-5 aspect-[1.54] overflow-hidden rounded-[22px] bg-[#0b666c]">
            <Image
              src="/mobile-app/why.webp"
              alt="Mobile app wireframe alongside a finished premium care app interface"
              fill
              sizes="(max-width: 1023px) 90vw, (max-width: 1440px) 40vw, 550px"
              className="object-cover"
            />
          </div>
        </div>

        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:gap-4">
          {reasons.map(({ title, description, icon: Icon, background, iconColor }) => (
            <li data-scroll-reveal key={title} className={`rounded-[24px] p-6 lg:p-7 ${background}`}>
              <span className={`flex size-10 items-center justify-center rounded-[13px] bg-white shadow-[0_5px_12px_rgba(15,65,70,0.05)] ${iconColor}`}>
                <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />
              </span>
              <h3 className="mt-8 text-[19px] leading-[1.25] font-semibold tracking-[-0.04em] lg:mt-11 lg:text-[21px]">{title}</h3>
              <p className="mt-3 text-[14px] leading-[1.65] text-[#42545a] lg:text-[15px]">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
