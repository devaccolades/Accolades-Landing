import Image from "next/image";

const technologies = [
  {
    title: "Flutter & React Native",
    description: "For cross-platform mobile applications with shared codebases and consistent interfaces.",
  },
  {
    title: "Kotlin & Swift",
    description: "For native mobile application development tailored to Android and iOS capabilities.",
  },
  {
    title: "Python & API Integration",
    description: "For backend development, business logic, data management, and third-party connectivity.",
  },
  {
    title: "Cloud & Database Solutions",
    description: "For cloud-based mobile applications requiring reliable data storage and flexible infrastructure.",
  },
];

export default function TechnologiesSection() {
  return (
    <section aria-labelledby="mobile-app-technologies-title" className="overflow-hidden bg-[#052b2d] font-mont text-white">
      <div className="mx-auto max-w-[1440px] pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div data-scroll-reveal className="px-6 sm:px-[4.2%]">
          <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-medium leading-tight text-[#a2dce3] lg:text-[12px]">technologies</span>
          <div className="mt-4 grid items-center gap-5 md:grid-cols-2 md:gap-10">
            <h2 id="mobile-app-technologies-title" className="text-[clamp(30px,4vw,54px)] leading-[1.08] font-normal tracking-[-0.045em]">
              Technologies for Modern <span className="text-[#95d8e1]">Mobile Applications</span>
            </h2>
            <p className="max-w-[620px] text-[13px] leading-[1.65] text-[#a1bcc0] lg:text-[16px]">
              Choosing the right technology affects development time, functionality, maintenance, and scalability. We evaluate platform requirements, integrations, security, and expected usage before recommending a suitable approach.
            </p>
          </div>
        </div>

        <div data-scroll-reveal="image" className="mt-8 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_85%,transparent)] lg:mt-10">
          <div className="md:[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <Image
              src="/mobile-app/technology.webp"
              alt="Mobile operations app surrounded by Flutter, React Native, Kotlin, Swift, Python and APIs, and Cloud and Database technologies"
              width={2560}
              height={1280}
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="relative px-6 sm:-mt-[3%] sm:px-[4.2%]">
          <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 md:grid-cols-4 lg:gap-4">
            {technologies.map((technology) => (
              <li data-scroll-reveal key={technology.title} className="rounded-[18px] border border-white/10 bg-white/[0.07] p-5 backdrop-blur-[12px] lg:p-6">
                <h3 className="text-[16px] leading-[1.25] font-medium tracking-[-0.035em] lg:text-[20px]">{technology.title}</h3>
                <p className="mt-3 text-[13px] leading-[1.65] text-[#a1bcc0] lg:text-[14px]">{technology.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-7 text-[11px] leading-[1.65] text-[#a1bcc0] lg:mt-9 lg:text-[13px]">
            Technology selection depends on project needs, existing systems, and implementation feasibility.
          </p>
        </div>
      </div>
    </section>
  );
}
