"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { EnquiryButton } from "../ui-ux/components/EnquiryProvider";

const locations = [
  {
    id: "kochi",
    name: "Kochi",
    background: "/crm/kochi.webp",
    intro: "Headquartered in Vennala, Kochi, Accolades Integrated has been working in digital and technology services since 2012.",
    description: "Our custom CRM software development service in Kochi focuses on helping businesses organise their customer information, manage sales activities and develop software around existing operational processes.",
    cta: "Discuss Your CRM Project in Kochi",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    background: "/crm/mumbai.webp",
    intro: "Accolades Integrated also operates an office and development centre in Malad West, Mumbai.",
    description: "Our custom CRM software development service in Mumbai addresses the requirements of businesses that need more control over customer records, sales workflows and connected business applications.",
    cta: "Enquire About CRM Development in Mumbai",
  },
];

export default function Locations() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const location = locations[activeIndex];

  function changeLocation(direction) {
    setActiveIndex((current) => (current + direction + locations.length) % locations.length);
  }

  return (
    <section aria-labelledby="crm-locations-title" className="bg-white text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-[8.25%] lg:py-20">
        <div className="mx-auto max-w-[850px] text-center">
          <h2 id="crm-locations-title" className="text-[clamp(30px,3.34vw,48px)] leading-none font-normal tracking-[-0.02em]">
            Custom <span className="bg-[linear-gradient(90deg,#91b4f4_0%,#76d2c0_32%,#fe9966_62%,#f392df_88%,#face55_100%)] bg-clip-text text-transparent">CRM</span> Software<br className="hidden sm:block" /> Development in Kochi and Mumbai
          </h2>
          <p className="mx-auto mt-6 max-w-[730px] font-almarai text-[14px] leading-[1.56] tracking-[-0.02em] text-[#484848] lg:text-[16px]">
            Accolades Integrated works with businesses across industries, combining digital marketing, web development and business technology services. Our presence in Kochi and Mumbai enables businesses in both markets to approach us for CRM development and related software requirements.
          </p>
        </div>

        <div role="region" aria-roledescription="carousel" aria-label="CRM services by city" className="mt-8 grid gap-2 md:grid-cols-[1.04fr_2fr]">
          <div className="relative isolate flex min-h-[400px] items-center overflow-hidden rounded-[20px] bg-[#173d48] text-white md:min-h-[490px] lg:min-h-[580px]">
            <Image src={location.background} alt="" fill sizes="(max-width: 767px) 90vw, 30vw" className="-z-20 object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/55" />
            <div aria-live="polite" aria-atomic="true" className="w-full px-10 py-12 text-center lg:px-11">
              <h3 className="text-[26px] leading-[1.12] font-bold tracking-[-0.02em] lg:text-[32px]">CRM Software Company in {location.name}</h3>
              <div className="mt-4 font-almarai text-[14px] leading-[1.6] tracking-[-0.02em] lg:text-[16px]">
                <p>{location.intro}</p>
                <p>{location.description}</p>
              </div>
              <EnquiryButton className="mt-5 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ff6b35] px-4 py-3 font-almarai text-[12px] leading-snug font-bold transition-colors hover:bg-[#e95725] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-[14px]">
                {location.cta}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </EnquiryButton>
            </div>
            <button type="button" onClick={() => changeLocation(-1)} aria-label="Previous city" className="absolute top-1/2 left-0 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-r-lg bg-black/20 hover:bg-black/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white">
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" onClick={() => changeLocation(1)} aria-label="Next city" className="absolute top-1/2 right-0 flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-l-lg bg-black/20 hover:bg-black/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white">
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>

          <div className="relative min-w-0 overflow-hidden rounded-[20px] bg-[#edf3f2]">
            <picture key={`${location.id}-${paused}`}>
              <source media="(prefers-reduced-motion: reduce)" srcSet={`/crm/${location.id}-map-poster.webp`} />
              {/* Animated WebP must bypass Next's static image optimisation. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/crm/${location.id}-map${paused ? "-poster" : ""}.webp`} alt={`Map highlighting ${location.name}`} width="480" height="270" loading="lazy" decoding="async" className="aspect-video h-full w-full object-cover md:absolute md:inset-0 md:aspect-auto" />
            </picture>
            <button type="button" onClick={() => setPaused((current) => !current)} aria-label={paused ? "Play map animation" : "Pause map animation"} className="absolute right-3 bottom-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hidden">
              {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
