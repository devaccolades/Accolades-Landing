import Image from "next/image";

const steps = [
  {
    title: "Discovery & Requirement Analysis",
    description: "We understand business objectives, target users, essential features, timelines, and technical requirements.",
  },
  {
    title: "UI/UX Design & Prototyping",
    description: "We create wireframes and interactive prototypes to validate the app’s navigation, layout, and user experience.",
  },
  {
    title: "Development & Integration",
    description: "We develop application features and connect approved APIs, databases, and supporting business systems.",
  },
  {
    title: "Testing & Quality Assurance",
    description: "We evaluate functionality, compatibility, usability, and performance through structured mobile app testing.",
  },
  {
    title: "Deployment & Ongoing Support",
    description: "We prepare the application for release and plan mobile app maintenance, updates, and improvements according to project requirements.",
  },
];

export default function ProcessSection() {
  return (
    <section aria-labelledby="mobile-app-process-title" className="bg-[#e8eeef] font-mont text-[#182326]">
      <div className="mx-auto max-w-[1440px] pt-14 pb-14 lg:pt-20 lg:pb-20">
        <div data-scroll-reveal className="px-6 sm:px-[4.2%]">
          <span className="inline-block rounded-full bg-[#e2f0f2] px-3 py-1 text-[10px] font-medium leading-tight text-[#007b89] lg:text-[12px]">process</span>
          <h2 id="mobile-app-process-title" className="mt-4 text-[clamp(30px,4vw,54px)] leading-[1.08] font-normal tracking-[-0.045em]">
            Our Mobile App Development <span className="text-[#007b89]">Process</span>
          </h2>
        </div>

        <Image
          data-scroll-reveal="image"
          src="/mobile-app/process.webp"
          alt="Three mobile screens showing the progression from wireframe to interactive prototype to finished app"
          width={2560}
          height={1120}
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="mt-8 h-auto w-full lg:mt-12"
        />

        <ol className="mx-6 mt-8 list-none divide-y divide-[#dce6e8] border-t border-[#dce6e8] p-0 sm:mx-[4.2%] lg:mt-12">
          {steps.map((step, index) => (
            <li data-scroll-reveal key={step.title} className="group grid grid-cols-[56px_1fr] items-start gap-x-5 gap-y-2 py-6 sm:grid-cols-[0.34fr_1fr_1fr] sm:items-center sm:gap-x-8 lg:py-8">
              <span aria-hidden="true" className="row-span-2 text-[48px] leading-none font-normal tracking-[-0.07em] text-[#cbdfe3] transition-colors duration-200 group-hover:text-[#15abc0] motion-reduce:transition-none sm:row-span-1 sm:text-[64px] lg:text-[88px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[16px] leading-[1.4] font-medium tracking-[-0.025em] lg:text-[20px]">{step.title}</h3>
              <p className="col-start-2 text-[13px] leading-[1.65] text-[#61757e] sm:col-start-auto lg:text-[15px]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
