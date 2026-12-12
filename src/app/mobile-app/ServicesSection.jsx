import Image from "next/image";

const services = [
  {
    title: "Android App Development",
    description: "Reach Android users with applications built for performance, usability, and device compatibility. Our Android app development approach prioritises intuitive navigation, reliable functionality, and smooth user experiences.",
    image: "/mobile-app/android.webp",
    alt: "Android service booking app with a confirmed booking and Material You interface",
  },
  {
    title: "iOS App Development",
    description: "Deliver consistent experiences across supported Apple devices. Our iOS app development solutions focus on interface quality, platform requirements, and performance while considering accessibility and application security.",
    image: "/mobile-app/ios.webp",
    alt: "iOS appointment booking app with Face ID sign-in and appointment notifications",
  },
  {
    title: "Cross-Platform App Development",
    description: "Build applications for Android and iOS using shared development technologies where appropriate. Cross-platform app development can simplify code maintenance, improve consistency, and reduce duplicated development effort.",
    image: "/mobile-app/s1.webp",
    alt: "Matching shopping apps on iOS and Android built from one codebase",
  },
  {
    title: "Custom Mobile App Development",
    description: "Every business operates differently. Our custom mobile application development services address specific workflows, customer requirements, integrations, and operational challenges without relying on unnecessary features.",
    image: "/mobile-app/s2.webp",
    alt: "Custom field operations app connected to CRM, ERP, payments and APIs",
  },
  {
    title: "Mobile App UI/UX Design",
    description: "We plan user journeys, information architecture, navigation, and interactive interfaces before development. Our mobile app interface design process helps create accessible applications that users can understand and navigate easily.",
    image: "/mobile-app/s3.webp",
    alt: "Mobile app wireframe and finished interface with colour tokens and typography",
    dark: true,
  },
];

export default function ServicesSection() {
  return (
    <section aria-labelledby="mobile-app-services-title" className="bg-white font-mont text-[#182326]">
      <div className="mx-auto max-w-[1440px] px-6 pt-4 pb-14 sm:px-[4.2%] lg:pt-6 lg:pb-20">
        <span className="inline-block rounded-full bg-[#e2f0f2] px-3 py-1 text-[10px] font-medium leading-tight text-[#007b89] lg:text-[12px]">services</span>
        <div data-scroll-reveal className="mt-4 grid items-end gap-5 md:grid-cols-2 md:gap-10">
          <h2 id="mobile-app-services-title" className="max-w-[650px] text-[clamp(30px,4vw,54px)] leading-[1.08] font-normal tracking-[-0.045em]">
            Our Mobile App<br className="hidden sm:block" /> Development <span className="text-[#007b89]">Services</span>
          </h2>
          <p className="max-w-[620px] text-[13px] leading-[1.65] text-[#61757e] lg:text-[16px]">
            We offer end-to-end mobile app development services designed around your audience, operational requirements, and long-term business goals.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-6 lg:mt-12 lg:gap-4">
          {services.map((service, index) => (
            <article data-scroll-reveal key={service.title} className={`flex min-w-0 flex-col overflow-hidden rounded-[20px] ${index < 2 ? "sm:col-span-3" : "sm:col-span-2"} ${service.dark ? "bg-[#063d43] text-white" : "bg-[#e8eeef]"}`}>
              <Image
                src={service.image}
                alt={service.alt}
                width={1600}
                height={1200}
                sizes={index < 2 ? "(max-width: 639px) 90vw, (max-width: 1440px) 46vw, 660px" : "(max-width: 639px) 90vw, (max-width: 1440px) 30vw, 435px"}
                className="h-auto w-full"
              />
              <div className="flex-1 p-5 sm:p-4 lg:p-6">
                <h3 className="text-[18px] leading-[1.3] font-medium tracking-[-0.035em] sm:text-[16px] lg:text-[22px]">{service.title}</h3>
                <p className={`mt-2 text-[13px] leading-[1.65] tracking-[-0.01em] lg:text-[14px] ${service.dark ? "text-[#b6ced1]" : "text-[#42545a]"}`}>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
