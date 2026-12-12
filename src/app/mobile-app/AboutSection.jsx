import Image from "next/image";

const platforms = [
  { name: "Android", technology: "Kotlin", alignment: "text-left" },
  { name: "iOS", technology: "Swift", alignment: "text-center" },
  { name: "Hybrid", technology: "Flutter & React Native", alignment: "text-right" },
];

const previews = [
  {
    image: "/mobile-app/about1.webp",
    label: "notifications",
    alt: "Mobile lock screen with appointment, delivery and offer notifications",
  },
  {
    image: "/mobile-app/about2.webp",
    label: "app icon",
    alt: "Mobile home screen featuring a custom app icon alongside everyday apps",
  },
];

export default function AboutSection() {
  return (
    <section aria-labelledby="mobile-app-about-title" className="bg-white font-mont text-[#182326]">
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-[4.2%] lg:py-20">
        <div data-scroll-reveal className="mx-auto max-w-[1100px] text-center">
          <span className="inline-block rounded-full bg-[#e2f0f2] px-3 py-1 text-[10px] font-medium leading-tight text-[#007b89] lg:text-[12px]">about</span>
          <h2 id="mobile-app-about-title" className="mt-5 text-[clamp(23px,3vw,42px)] leading-[1.24] font-normal tracking-[-0.045em]">
            Accolades Integrated is a <span className="text-[#007b89]">Mobile App Development Company</span> helping businesses turn ideas into <span className="text-[#007b89]">functional</span>, <span className="text-[#007b89]">engaging</span>, and <span className="text-[#007b89]">scalable</span> mobile applications.
          </h2>
          <p className="mx-auto mt-6 max-w-[900px] text-[13px] leading-[1.65] text-[#61757e] lg:text-[16px]">
            From initial strategy to development and deployment, we focus on applications that solve business challenges and improve customer experiences.
          </p>
          <p className="mx-auto mt-5 max-w-[1050px] text-[13px] leading-[1.65] text-[#61757e] lg:text-[16px]">
            As a Mobile App Development Company, we offer tailored solutions for startups, growing businesses, and enterprises in Mumbai, Kochi, and other Kerala and Indian markets. Our approach combines mobile app UI/UX design, practical functionality, and modern development practices.
          </p>
        </div>

        <dl className="mt-9 grid grid-cols-[1.2fr_0.8fr_1.2fr] gap-2 lg:mt-12">
          {platforms.map((platform) => (
            <div data-scroll-reveal key={platform.name} className={`min-w-0 ${platform.alignment}`}>
              <dt className="text-[clamp(30px,8.2vw,112px)] leading-none font-normal tracking-[-0.065em] text-[#cde0e4]">{platform.name}</dt>
              <dd className="mt-4 text-[10px] leading-relaxed tracking-[-0.02em] text-[#405762] sm:text-[13px] lg:mt-6 lg:text-[18px]">{platform.technology}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:gap-4">
          {previews.map((preview) => (
            <figure data-scroll-reveal="image" key={preview.image} className="relative overflow-hidden rounded-[20px] bg-[#eaf3f4]">
              <Image src={preview.image} alt={preview.alt} width={1600} height={1200} sizes="(max-width: 639px) 90vw, (max-width: 1440px) 46vw, 660px" className="h-auto w-full" />
              <figcaption className="absolute top-4 left-4 rounded-full bg-[#e2f0f2]/90 px-3 py-1 text-[10px] font-medium text-[#007b89] lg:top-5 lg:left-5 lg:text-[12px]">{preview.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
