"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { websiteWorks } from "./websiteWorks";
import { createWebsiteMotion } from "./websiteMotion";
import { createWebsiteBloom } from "./websiteBloom";

function BrowserPreview({ project }) {
  return (
    <>
      <div className="flex h-[26px] items-center gap-[5px] border-b border-black/10 px-2.5">
        <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-black/10" />
        <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-black/10" />
        <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-black/10" />
        <span className="ml-2.5 truncate rounded-full bg-black/5 px-2.5 py-px text-[11px] text-[#62615e]">{project.domain}</span>
      </div>
      <div className="relative aspect-[1.95/1] overflow-hidden bg-[#eeeeeb]">
        <Image src={project.image} alt={`${project.name} website preview`} fill sizes="(max-width: 760px) 90vw, (max-width: 980px) 460px, 500px" className="object-cover object-top" />
      </div>
    </>
  );
}

export default function WebsiteSection({ previewOpen }) {
  const section = useRef(null);
  const canvas = useRef(null);
  const motion = useRef(null);
  const current = useRef({ index: 0 });
  const [shown, setShown] = useState(10);
  const projects = websiteWorks.slice(0, shown);

  useEffect(() => {
    const instance = createWebsiteMotion(section.current, current.current);
    motion.current = instance;
    return () => {
      instance.destroy();
      motion.current = null;
    };
  }, [shown]);

  useEffect(() => { motion.current?.setPaused(previewOpen); }, [previewOpen, shown]);
  useEffect(() => createWebsiteBloom(section.current, canvas.current), []);

  return (
    <section ref={section} id="web" aria-labelledby="our-works-web-title" className="relative scroll-mt-[144px] overflow-x-clip px-[max(5vw,16px)] py-[clamp(72px,9vw,130px)] md:scroll-mt-[180px]">
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute top-0 left-0" />
      <div className="relative z-[1] mx-auto max-w-[1320px]">
        <div data-web-reveal className="mb-11 grid items-end gap-7 min-[981px]:grid-cols-[1.1fr_.9fr] min-[981px]:gap-x-[60px]">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[13px] text-[#62615e] before:h-px before:w-6 before:bg-current">Web development</p>
            <h2 id="our-works-web-title" className="font-urbanist text-[clamp(32px,3.9vw,54px)] leading-[1.08] font-normal tracking-[-.015em] text-balance">Websites, live and <span className="text-[#0c7379]">working for their owners.</span></h2>
          </div>
          <div>
            <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#62615e]">WordPress builds, full-stack React and Next.js platforms and e-commerce stores. Every project here is live <span aria-hidden="true">—</span> <span className="max-[760px]:hidden">hover a name to preview it, click to visit.</span><span className="min-[761px]:hidden">scroll to preview, tap a name to visit.</span></p>
            <ul aria-label="Web development services" className="mt-[18px] flex list-none flex-wrap gap-2 p-0">
              {["WordPress", "Full-stack", "E-commerce", "ERP software"].map((tag) => <li key={tag} className="rounded-full border border-black/10 px-3 py-[5px] text-[13px] text-[#62615e]">{tag}</li>)}
            </ul>
          </div>
        </div>
        <div className="grid items-start gap-[clamp(30px,5vw,80px)] min-[981px]:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]">
          <div data-web-stack data-web-reveal className="relative aspect-[4/3.3] w-full max-w-[560px] max-[760px]:hidden min-[981px]:sticky min-[981px]:top-[190px]">
            {projects.map((project, index) => (
              <a key={project.name} data-web-frame href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} website (opens in a new tab)`} tabIndex={index === 0 ? 0 : -1} style={{ transform: `translate(${index * 6}%, ${index * 9}%) scale(${1 - index * .05})`, zIndex: 20 - index, opacity: index > 2 ? 0 : 1 - index * .18, pointerEvents: index ? "none" : "auto" }} className="absolute block w-[82%] overflow-hidden rounded-[10px] border border-black/10 bg-[#eeeeeb] shadow-[0_20px_60px_rgba(0,0,0,.14)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] motion-reduce:transition-none">
                <BrowserPreview project={project} />
              </a>
            ))}
          </div>
          <ul data-web-sites aria-label="Website projects" className="m-0 list-none border-t border-black/10 p-0">
            {projects.map((project, index) => (
              <li key={project.name} data-web-row={index} className="group/site relative">
                <a data-web-link href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} website (opens in a new tab)`} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 border-b border-black/10 px-1 py-[18px] transition-[padding] duration-300 hover:pl-[14px] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0c7379] motion-reduce:transition-none min-[761px]:group-data-[active=true]/site:pl-[14px]">
                  <h3 className="font-urbanist text-[clamp(22px,2.2vw,28px)] leading-[1.15] font-normal max-[760px]:group-data-[active=true]/site:text-[#0c7379]">{project.name}</h3>
                  <p className="col-start-1 text-[13px] leading-normal text-[#62615e]">{project.category} <span aria-hidden="true">·</span> {project.domain}</p>
                  <span aria-hidden="true" className="col-start-2 row-span-2 row-start-1 grid size-[38px] place-items-center rounded-full border border-black/10 transition-colors duration-300 group-hover/site:bg-[#111] group-hover/site:text-[#f7f7f5] group-data-[active=true]/site:bg-[#111] group-data-[active=true]/site:text-[#f7f7f5] max-[760px]:group-data-[active=true]/site:border-[#0c7379] max-[760px]:group-data-[active=true]/site:bg-[#0c7379]"><ArrowUpRight className="size-4" /></span>
                </a>
                <span data-web-progress aria-hidden="true" className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-[#0c7379] max-[760px]:hidden motion-reduce:hidden" />
                <div data-web-mobile className="h-0 overflow-hidden min-[761px]:hidden">
                  <div className="px-1 pt-0.5 pb-[18px]">
                    <div className="overflow-hidden rounded-[10px] border border-black/10 bg-[#eeeeeb] shadow-[0_12px_30px_rgba(0,0,0,.1)]"><BrowserPreview project={project} /></div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {shown < websiteWorks.length && (
          <div className="mt-[34px] flex justify-center">
            <button type="button" onClick={() => setShown((count) => Math.min(count + 10, websiteWorks.length))} className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-black/15 px-[22px] py-2 text-[14px] font-medium transition-colors hover:bg-[#0c7379] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]">Load more websites ({websiteWorks.length - shown} more)</button>
          </div>
        )}
      </div>
    </section>
  );
}
