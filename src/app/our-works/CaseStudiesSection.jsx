"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { caseStudies } from "./caseStudies";

export default function CaseStudiesSection() {
  const section = useRef(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (reduced.matches) return;
        animations.push(entry.target.animate([
          { opacity: 0, transform: "translateY(30px)" },
          { opacity: 1, transform: "translateY(0)" },
        ], { duration: 900, easing: "cubic-bezier(.2,.7,.2,1)" }));
      });
    }, { threshold: .12 });
    section.current.querySelectorAll("[data-case-reveal]").forEach((element) => observer.observe(element));
    const finish = () => animations.forEach((animation) => animation.cancel());
    reduced.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", finish);
      finish();
    };
  }, []);

  return (
    <section ref={section} id="cases" aria-labelledby="our-works-cases-title" className="scroll-mt-[144px] border-t border-black/10 px-[max(5vw,16px)] py-[clamp(72px,9vw,130px)] md:scroll-mt-[180px]">
      <div className="mx-auto max-w-[1320px]">
        <div data-case-reveal className="mb-11 grid items-end gap-7 min-[981px]:grid-cols-[1.1fr_.9fr] min-[981px]:gap-x-[60px]">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[13px] text-[#62615e] before:h-px before:w-6 before:bg-current">Digital marketing · Case studies</p>
            <h2 id="our-works-cases-title" className="font-urbanist text-[clamp(32px,3.9vw,54px)] leading-[1.08] font-normal tracking-[-.015em] text-balance">The numbers <span className="text-[#0c7379]">behind the work.</span></h2>
          </div>
          <div>
            <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#62615e]">SEO, performance marketing, social and content programmes, written up with the challenge, the plan and the results. Download the full case studies.</p>
            <ul aria-label="Digital marketing services" className="mt-[18px] flex list-none flex-wrap gap-2 p-0">
              {["Performance marketing", "SEO", "SMM", "Google Ads"].map((tag) => <li key={tag} className="rounded-full border border-black/10 px-3 py-[5px] text-[13px] text-[#62615e]">{tag}</li>)}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[18px] min-[761px]:grid-cols-2">
          {caseStudies.map((study) => (
            <article key={study.id} data-case-reveal className="min-w-0">
              <a href={study.attachment} target="_blank" rel="noopener noreferrer" aria-label={`${study.title}: download case study PDF (opens in a new tab)`} className="group flex h-full flex-col overflow-hidden rounded-[10px] border border-black/10 bg-[#eeeeeb] transition-transform duration-[400ms] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] motion-reduce:transform-none motion-reduce:transition-none">
                <div className="relative aspect-video overflow-hidden bg-black/5">
                  <Image src={study.cover} alt={`${study.title} case study cover`} fill sizes="(max-width: 760px) 90vw, (max-width: 1467px) 45vw, 651px" className="object-cover object-top transition-transform duration-[900ms] group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none" />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 px-[22px] pt-[22px] pb-6">
                  <span className="self-start rounded-full border border-black/10 px-3 py-[5px] text-[13px] text-[#62615e]">{study.category}</span>
                  <h3 className="font-urbanist text-[30px] leading-[1.1] font-normal">{study.title}</h3>
                  <p className="flex-1 text-[15px] leading-[1.6] text-[#62615e]">{study.description}</p>
                  <span className="mt-1.5 inline-flex items-center gap-2 text-[14px] font-medium">Download case study <ArrowDown aria-hidden="true" className="size-4" /></span>
                </div>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-[34px] flex justify-center">
          <Link href="/case-studies" className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-black/15 px-[22px] py-2 text-[14px] font-medium transition-colors hover:bg-[#0c7379] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]">All case studies <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </div>
      </div>
    </section>
  );
}
