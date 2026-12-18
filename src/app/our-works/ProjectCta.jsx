"use client";

import { useEffect, useRef } from "react";
import { EnquiryButton } from "../ui-ux/components/EnquiryProvider";
import { ArrowRight } from "lucide-react";

export default function ProjectCta() {
  const section = useRef(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (!reduced.matches) animations.push(entry.target.animate([
          { opacity: 0, transform: "translateY(30px)" },
          { opacity: 1, transform: "translateY(0)" },
        ], { duration: 900, easing: "cubic-bezier(.2,.7,.2,1)" }));
      });
    }, { threshold: .12 });
    section.current.querySelectorAll("[data-cta-reveal]").forEach((element) => observer.observe(element));
    const finish = () => animations.forEach((animation) => animation.cancel());
    reduced.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", finish);
      finish();
    };
  }, []);

  return (
    <section ref={section} aria-labelledby="our-works-cta-title" className="border-t border-black/10 px-[max(5vw,16px)] pt-[clamp(80px,11vw,160px)] pb-10 text-center md:pb-16">
      <h2 data-cta-reveal id="our-works-cta-title" className="mb-[22px] font-urbanist text-[clamp(40px,6vw,86px)] leading-[1.04] font-normal tracking-[-.015em] text-balance">Your brand <span className="text-[#0c7379]">could be next.</span></h2>
      <p data-cta-reveal className="mx-auto mb-[30px] max-w-[46ch] text-[15px] leading-[1.6] text-[#62615e]">Tell us what you are building. We will come back with ideas, a plan and a timeline.</p>
      <div data-cta-reveal className="mb-7 flex flex-wrap items-center justify-center gap-[18px]">
        <EnquiryButton className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full bg-[#0c7379] px-[22px] py-2 text-[14px] font-medium text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] motion-reduce:transform-none">Start a project <ArrowRight aria-hidden="true" className="size-4" /></EnquiryButton>
        <a href="https://wa.me/919048100233" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-black/15 px-[22px] py-2 text-[14px] font-medium transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] motion-reduce:transform-none">Chat on WhatsApp</a>
      </div>
      <div data-cta-reveal className="flex flex-wrap justify-center gap-x-7 gap-y-2 text-[14px] leading-[1.6] text-[#62615e]">
        <a href="tel:+919048100233" className="hover:text-[#111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]">+91 90481 00233</a>
        <a href="mailto:mail@accoladesintegrated.com" className="break-all hover:text-[#111] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]">mail@accoladesintegrated.com</a>
      </div>
    </section>
  );
}
