"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const industries = [
  {
    title: "E-commerce & Retail",
    description: "Product catalogues, secure checkout, order tracking, and customer accounts.",
    image: "/mobile-app/ecom-retail.webp",
    alt: "Mobile shopping app with product categories and offers",
  },
  {
    title: "Healthcare & Wellness",
    description: "Appointment scheduling, patient communication, and service information.",
    image: "/mobile-app/healthcare.webp",
    alt: "Healthcare app with doctor appointments and available booking slots",
  },
  {
    title: "Education & E-learning",
    description: "Course access, learning materials, assessments, and progress tracking.",
    image: "/mobile-app/education.webp",
    alt: "Learning app with courses, lessons and student progress",
  },
  {
    title: "Real Estate & Property",
    description: "Property listings, enquiry management, site visit scheduling, and customer engagement.",
    image: "/mobile-app/realestate.webp",
    alt: "Property app displaying an apartment listing and site visit options",
  },
  {
    title: "Enterprise & Service Businesses",
    description: "Internal workflows, employee access, field operations, and reporting systems.",
    image: "/mobile-app/enterprise.webp",
    alt: "Enterprise operations app with workload reports and assigned tasks",
  },
];

export default function IndustriesSection() {
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = track.current;
    function updateEdges() {
      setEdges({ start: element.scrollLeft <= 2, end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2 });
    }
    updateEdges();
    element.addEventListener("scroll", updateEdges, { passive: true });
    const observer = new ResizeObserver(updateEdges);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", updateEdges);
      observer.disconnect();
    };
  }, []);

  function scrollCards(direction) {
    const element = track.current;
    const card = element.firstElementChild;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    element.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      scrollCards(event.key === "ArrowLeft" ? -1 : 1);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      track.current.scrollTo({ left: event.key === "Home" ? 0 : track.current.scrollWidth, behavior: "instant" });
    }
  }

  return (
    <section aria-labelledby="mobile-app-industries-title" className="overflow-hidden bg-[#e8eeef] font-mont text-[#182326]">
      <div className="mx-auto max-w-[1440px] py-14 lg:py-20">
        <div data-scroll-reveal className="px-6 sm:px-[4.2%]">
          <span className="inline-block rounded-full bg-[#e2f0f2] px-3 py-1 text-[10px] font-medium leading-tight text-[#007b89] lg:text-[12px]">industries</span>
          <div className="mt-4 grid items-center gap-5 md:grid-cols-2 md:gap-10">
            <h2 id="mobile-app-industries-title" className="max-w-[650px] text-[clamp(30px,4vw,54px)] leading-[1.08] font-normal tracking-[-0.045em]">
              Mobile App Solutions for <span className="text-[#007b89]">Different Industries</span>
            </h2>
            <div className="max-w-[620px] space-y-3 text-[13px] leading-[1.65] text-[#61757e] lg:text-[16px]">
              <p>A successful app should simplify a task, improve a service, or support a measurable business objective.</p>
              <p>Our business mobile app solutions can address industry-specific requirements across several sectors.</p>
            </div>
          </div>
        </div>

        <ul
          ref={track}
          id="mobile-app-industries-track"
          aria-label="Mobile app industries. Use the arrow keys or swipe to explore all five industries."
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="scrollbar-hidden mt-8 flex snap-x snap-mandatory scroll-px-6 list-none gap-3 overflow-x-auto overscroll-x-contain px-6 py-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#007b89] sm:scroll-px-[4.2%] sm:px-[4.2%] lg:mt-12 lg:gap-4"
        >
          {industries.map((industry) => (
            <li data-scroll-reveal key={industry.title} className="flex min-w-0 shrink-0 basis-[82%] snap-start flex-col overflow-hidden rounded-[20px] bg-white sm:basis-[42%] md:basis-[29%]">
              <Image src={industry.image} alt={industry.alt} width={1200} height={1240} sizes="(max-width: 639px) 80vw, (max-width: 767px) 42vw, (max-width: 1440px) 29vw, 400px" className="h-auto w-full" />
              <div className="flex-1 p-5 lg:p-6">
                <h3 className="text-[17px] leading-[1.3] font-semibold tracking-[-0.035em] lg:text-[21px]">{industry.title}</h3>
                <p className="mt-3 text-[13px] leading-[1.65] text-[#61757e] lg:text-[14px]">{industry.description}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-end gap-2 px-6 sm:px-[4.2%]">
          <button type="button" aria-label="Previous industries" aria-controls="mobile-app-industries-track" disabled={edges.start} onClick={() => scrollCards(-1)} className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#0c7379]/25 text-[#0c7379] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007b89] disabled:cursor-default disabled:opacity-30">
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <button type="button" aria-label="Next industries" aria-controls="mobile-app-industries-track" disabled={edges.end} onClick={() => scrollCards(1)} className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-[#0c7379]/25 text-[#0c7379] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007b89] disabled:cursor-default disabled:opacity-30">
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
