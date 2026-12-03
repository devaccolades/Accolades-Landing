"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { EnquiryButton } from "../ui-ux/components/EnquiryProvider";
import CarouselEdgeEffect from "./CarouselEdgeEffect";

const services = [
  {
    title: "Custom CRM Software Development",
    description: "We develop CRM systems tailored to your business, covering customer records, lead assignment, sales tracking and reporting. Each feature is planned around your team’s daily workflows.",
  },
  {
    title: "Sales CRM and Lead Management",
    description: "Manage enquiries, assign leads and track opportunities through different sales stages. A centralised CRM helps sales teams organise follow ups and monitor pipeline progress.",
  },
  {
    title: "CRM Integration Services",
    description: "Connect CRM functionality with websites, enquiry forms, business applications and compatible third party platforms. These integrations reduce duplicate data entry and improve information flow between systems.",
  },
  {
    title: "CRM Customisation and Workflow Automation",
    description: "Customise fields, approvals, notifications and task assignments to match your operations. Automating repetitive activities can reduce manual work and improve coordination between teams.",
  },
  {
    title: "Web Based and Mobile CRM Solutions",
    description: "Access customer information through web based CRM applications and mobile friendly interfaces. We develop solutions based on user requirements, including dashboards and role specific access.",
  },
  {
    title: "CRM Migration, Maintenance and Support",
    description: "We assess existing customer data, migration requirements and system compatibility. Testing, deployment assistance and ongoing support are planned according to the agreed project scope.",
  },
];

function GradientCrm() {
  return <span className="bg-[linear-gradient(90deg,#91b4f4_0%,#76d2c0_32%,#fe9966_62%,#f392df_88%,#face55_100%)] bg-clip-text text-transparent">CRM</span>;
}

// Coordinates match the peaks in the exported chart, including its viewBox inset.
const chartPoints = [[144, 136.372], [520, 222.372], [658, 136.372], [1000.5, 65.3723], [1209.5, 136.372], [1395, 136.372]];

export default function OverviewServices() {
  const track = useRef(null);
  const [bounds, setBounds] = useState({ start: true, end: false });
  const updateBounds = useCallback(() => {
    const element = track.current;
    if (!element) return;
    setBounds({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
  }, []);

  useEffect(() => {
    updateBounds();
    const observer = new ResizeObserver(updateBounds);
    observer.observe(track.current);
    return () => observer.disconnect();
  }, [updateBounds]);

  function scrollCards(direction) {
    const element = track.current;
    if (!element) return;
    const cards = element.querySelectorAll("article");
    const distance = cards[1].offsetLeft - cards[0].offsetLeft;
    element.scrollBy({ left: direction * distance, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <div className="overflow-hidden bg-white text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]">
      <section aria-labelledby="crm-overview-title" className="bg-[#edeef5] bg-[radial-gradient(#d7d9e0_1px,transparent_1px)] bg-size-[20px_20px]">
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-7 px-6 pt-14 sm:px-[6.25%] md:grid-cols-[1.1fr_1fr] md:gap-[12%] md:pt-[88px]">
          <div>
            <h2 id="crm-overview-title" className="max-w-[574px] text-[clamp(30px,3.34vw,48px)] leading-none font-normal tracking-[-0.02em]">
              What Is Custom <GradientCrm /> Software Development?
            </h2>
            <p className="mt-5 max-w-[507px] text-[14px] leading-[1.56] tracking-[-0.02em] text-[#484848] lg:text-[16px]">
              Custom CRM software development involves designing a customer relationship management system around the specific requirements of a business. Unlike ready made CRM platforms with predefined workflows, a custom solution can accommodate unique sales processes, reporting requirements, user roles and integrations.
            </p>
          </div>
          <div className="max-w-[507px] space-y-6 text-[14px] leading-[1.56] tracking-[-0.02em] text-[#484848] md:pt-6 lg:space-y-10 lg:text-[16px]">
            <p>A well planned CRM helps teams organise customer records, track enquiries, manage sales opportunities and coordinate follow ups. It also gives managers a clearer view of ongoing activities.</p>
            <p>For businesses handling multiple lead sources, departments or customer interactions, custom CRM solutions can bring greater consistency to daily operations.</p>
          </div>
        </div>

        <div aria-hidden="true" className="relative mt-5 aspect-[1440/500] overflow-hidden md:-mt-8 lg:-mt-12">
          <div className="absolute top-0 -left-[3.61%] aspect-[1544/699.372] w-[107.22%]">
            <Image src="/crm/sales-chart.svg" alt="" width={1544} height={699.372} className="h-auto w-full" />
            {chartPoints.map(([x, y], index) => (
              <span key={x} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x / 1544 * 100}%`, top: `${y / 699.372 * 100}%` }}>
                <span className="block size-3 rounded-full border border-white bg-[#ff6b3d] outline outline-1 outline-[#ff6b3d] sm:size-4 lg:size-5" />
                {index === 1 && <span className="absolute bottom-full left-1/2 mb-2 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-[#e5e7eb] px-3 py-2 text-[12px] leading-none whitespace-nowrap shadow-sm lg:text-[18px]"><b>36</b> Sales</span>}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="crm-services-title" className="relative -mt-[8vw] pb-14 lg:pb-20">
        <div className="relative z-10 mx-auto max-w-[690px] px-6 text-center">
          <h2 id="crm-services-title" className="text-[clamp(30px,3.34vw,48px)] leading-none font-normal tracking-[-0.02em]">
            Custom <GradientCrm /> Development Services for Your Business
          </h2>
          <p className="mx-auto mt-6 max-w-[574px] text-[14px] leading-[1.56] tracking-[-0.02em] text-[#484848] lg:text-[16px]">
            Every business manages customers differently. We develop CRM solutions around your sales processes, customer interactions and operational requirements.
          </p>
        </div>

        <CarouselEdgeEffect />
        <div
          ref={track}
          id="crm-service-cards"
          role="region"
          aria-label="CRM development services, scroll to explore all six"
          tabIndex={0}
          onScroll={updateBounds}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              scrollCards(event.key === "ArrowRight" ? 1 : -1);
            }
          }}
          className="relative z-10 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-6 py-3 [scrollbar-width:none] [scroll-padding-inline:24px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0c7379] sm:gap-[26px] sm:px-0 sm:[scroll-padding-inline:0px] sm:[filter:url(#crm-carousel-edges)] motion-reduce:filter-none lg:mt-16 [&::-webkit-scrollbar]:hidden"
        >
          {services.map((service, index) => (
            <article key={service.title} aria-label={`${index + 1} of ${services.length}`} className="flex w-[min(82vw,374px)] shrink-0 snap-start items-start gap-2.5 rounded-[20px] bg-linear-to-br from-[#f4f4f4] to-white p-5 sm:w-[320px] lg:w-[374px]">
              <Image src="/crm/service-dot.svg" alt="" width={16} height={16} className="mt-1 shrink-0" />
              <div>
                <h3 className="text-[21px] leading-[1.12] font-bold tracking-[-0.025em] lg:text-[24px]">{service.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.56] tracking-[-0.02em] text-[#484848] lg:text-[16px]">{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="relative z-10 mx-auto mt-6 flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 sm:px-[8%] lg:mt-10">
          <div className="flex gap-4">
            <button type="button" aria-label="Previous CRM services" aria-controls="crm-service-cards" disabled={bounds.start} onClick={() => scrollCards(-1)} className="flex size-12 cursor-pointer items-center justify-center rounded-[18px] bg-black text-white transition-colors hover:bg-[#0c7379] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] disabled:cursor-not-allowed disabled:bg-[#e3e3e3] disabled:text-black lg:size-16"><ArrowLeft size={24} aria-hidden="true" /></button>
            <button type="button" aria-label="Next CRM services" aria-controls="crm-service-cards" disabled={bounds.end} onClick={() => scrollCards(1)} className="flex size-12 cursor-pointer items-center justify-center rounded-[18px] bg-black text-white transition-colors hover:bg-[#0c7379] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] disabled:cursor-not-allowed disabled:bg-[#e3e3e3] disabled:text-black lg:size-16"><ArrowRight size={24} aria-hidden="true" /></button>
          </div>
          <EnquiryButton className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-[#0c7379] px-4 py-3 text-[13px] font-bold text-white shadow-[0_15px_25px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#095c61] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] sm:text-[14px]">
            Explore a CRM Solution for Your Business
            <Image src="/crm/arrow-up-right.svg" alt="" width={16} height={16} />
          </EnquiryButton>
        </div>
      </section>
    </div>
  );
}
