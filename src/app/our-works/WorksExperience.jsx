"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { works } from "./works";
import { createWorksMotion } from "./reelMotion";
import WorkPreview from "./WorkPreview";
import BrandingSection from "./BrandingSection";
import { brandingWorks } from "./brandingWorks";
import WebsiteSection from "./WebsiteSection";
import { websiteWorks } from "./websiteWorks";
import CaseStudiesSection from "./CaseStudiesSection";
import { caseStudies } from "./caseStudies";
import ClientsSection from "./ClientsSection";
import ProjectCta from "./ProjectCta";
import VideoSection from "./VideoSection";
import { videoWorks } from "./videoWorks";

const categories = [
  { id: "graphics", label: "Graphics & social", count: works.length },
  { id: "branding", label: "Branding & packaging", count: brandingWorks.length },
  { id: "video", label: "Video production", count: videoWorks.length },
  { id: "web", label: "Websites", count: websiteWorks.length },
  { id: "cases", label: "Case studies", count: caseStudies.length },
  { id: "clients", label: "Clients" },
];

export default function WorksExperience() {
  const hero = useRef(null);
  const stage = useRef(null);
  const grid = useRef(null);
  const motion = useRef(null);
  const controls = useRef({ paused: false, previewOpen: false });
  const [paused, setPaused] = useState(false);
  const [order, setOrder] = useState(() => works.map((_, index) => index));
  const [expanded, setExpanded] = useState(false);
  const [selection, setSelection] = useState(null);
  const [categoriesPinned, setCategoriesPinned] = useState(false);
  const [activeCategory, setActiveCategory] = useState("graphics");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveCategory(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -50% 0px" });
    ["graphics", "branding", "video", "web", "cases", "clients"].forEach((id) => observer.observe(document.getElementById(id)));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 768px)");
    let observer;
    function observeHero() {
      observer?.disconnect();
      observer = new IntersectionObserver(([entry]) => {
        setCategoriesPinned(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      }, { rootMargin: `-${desktop.matches ? 110 : 74}px 0px 0px 0px` });
      observer.observe(hero.current);
    }
    observeHero();
    desktop.addEventListener("change", observeHero);
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", observeHero);
    };
  }, []);

  const openPreview = useCallback((index, element, items = works) => {
    controls.current.previewOpen = true;
    setSelection({ index, element, items, rect: element.getBoundingClientRect() });
  }, []);

  useEffect(() => {
    const instance = createWorksMotion({
      hero: hero.current, stage: stage.current, grid: grid.current, works,
      controls: controls.current,
      reorder: (next) => flushSync(() => setOrder(next)),
      openPreview,
    });
    motion.current = instance;
    const animations = [];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduced.matches) {
      hero.current.querySelectorAll("[data-works-intro]").forEach((element, index) => {
        animations.push(element.animate([
          { opacity: 0, filter: "blur(10px)", transform: "translateY(14px)" },
          { opacity: 1, filter: "blur(0px)", transform: "none" },
        ], { duration: 1000, delay: index * 120, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
      });
    }
    const stopIntro = (event) => { if (event.matches) animations.forEach((animation) => animation.cancel()); };
    reduced.addEventListener("change", stopIntro);
    return () => {
      instance.destroy();
      motion.current = null;
      animations.forEach((animation) => animation.cancel());
      reduced.removeEventListener("change", stopIntro);
    };
  }, [openPreview]);

  function togglePause() {
    controls.current.paused = !controls.current.paused;
    setPaused(controls.current.paused);
    motion.current?.refresh();
  }

  function scrollToSection(event, id) {
    event.preventDefault();
    document.getElementById(id).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    history.replaceState(null, "", `#${id}`);
    setActiveCategory(id);
  }

  function scrollToGraphics(event) {
    scrollToSection(event, "graphics");
  }

  return (
    <main className="bg-[#f7f7f5] font-mont text-[#111]">
      <section
        ref={hero}
        aria-labelledby="our-works-title"
        className="relative h-screen min-h-[640px] touch-pan-y overflow-hidden bg-[linear-gradient(rgba(0,0,0,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.06)_1px,transparent_1px)] bg-size-[64px_64px] bg-center max-[760px]:flex max-[760px]:h-auto max-[760px]:min-h-0 max-[760px]:flex-col max-[760px]:pt-[100px] [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:flex [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:h-auto [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:min-h-0 [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:flex-col [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:pt-[120px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_45%,transparent_40%,#f7f7f5_92%)]" />
        <div
          ref={stage}
          role="group"
          aria-label="Interactive poster reel. Drag horizontally or use the left and right arrow keys. View all work below for individual artwork links."
          tabIndex={0}
          className="absolute inset-0 z-[1] cursor-grab touch-pan-y select-none [perspective:1300px] [perspective-origin:60%_42%] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#0c7379] max-[760px]:relative max-[760px]:inset-auto max-[760px]:mb-5 max-[760px]:h-[clamp(290px,34svh,304px)] max-[760px]:flex-none max-[760px]:[clip-path:inset(-200px_0_-20px_0)] max-[760px]:[perspective-origin:50%_50%] [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:relative [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:inset-auto [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:mb-11 [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:h-[clamp(380px,40svh,500px)] [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:[perspective-origin:50%_50%]"
        />
        <div className="pointer-events-none absolute bottom-[clamp(40px,9vh,90px)] left-[max(5vw,16px)] z-[5] max-w-[440px] text-[15px] leading-[1.55] [&>*]:pointer-events-auto max-[760px]:relative max-[760px]:inset-auto max-[760px]:max-w-none max-[760px]:px-[max(5vw,16px)] max-[760px]:pb-14 [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:relative [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:inset-auto [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:max-w-[620px] [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:px-[max(5vw,16px)] [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:pt-2 [@media(min-width:761px)_and_(max-width:1099px)_and_(orientation:portrait)]:pb-[72px]">
          <p data-works-intro className="mb-[18px] flex items-center gap-3 text-[11px] tracking-[.14em] text-[#62615e] uppercase before:h-px before:w-[34px] before:bg-current">Graphic design · Selected work</p>
          <h1 data-works-intro id="our-works-title" className="mb-[18px] font-urbanist text-[clamp(42px,5.4vw,76px)] leading-[1.04] font-normal tracking-[-.02em]">Every brand,<span className="block text-[#0c7379]">every story.</span></h1>
          <p data-works-intro className="mb-6 max-w-[36ch] text-[#62615e]">Posters, campaigns, social creatives and brand identities from the Accolades graphic design studio in Kochi and Mumbai. Drag or swipe the reel, hover to slow it, click any piece to see it full.</p>
          <div data-works-intro className="mb-7 flex flex-wrap items-center gap-[18px]">
            <Link href="/contact-us" className="inline-flex h-11 items-center gap-2.5 rounded-full bg-[#0c7379] px-[22px] text-[14px] font-medium text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] motion-reduce:transform-none">Start a project <ArrowRight aria-hidden="true" className="size-4" /></Link>
            <a href="#graphics" onClick={scrollToGraphics} className="text-[14px] text-[#62615e] underline-offset-4 hover:text-[#111] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]">View all work</a>
          </div>
          <div data-works-intro className="flex flex-col gap-1 text-[12px] text-[#62615e]">
            <span><b className="font-medium text-[#111]">{works.length}</b> featured pieces</span>
            <span>Work for Confident Group, CIDBI, TJP Rubber, Classic Homes</span>
          </div>
        </div>
        <div className="absolute right-[max(4vw,16px)] bottom-[clamp(40px,9vh,90px)] z-[5] flex flex-col items-end gap-4 max-[1099px]:bottom-5">
          <button type="button" onClick={togglePause} aria-pressed={paused} aria-label={paused ? "Resume poster animation" : "Pause poster animation"} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-[#f7f7f5]/80 px-3 text-[11px] text-[#62615e] backdrop-blur-sm hover:text-[#0c7379] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c7379]">{paused ? <Play aria-hidden="true" className="size-3" /> : <Pause aria-hidden="true" className="size-3" />} {paused ? "Play reel" : "Pause reel"}</button>
          <a href="#graphics" onClick={scrollToGraphics} className="flex items-center gap-2 text-[12px] text-[#62615e] max-[1099px]:hidden">Scroll for the full archive <ArrowDown aria-hidden="true" className="size-4" /></a>
        </div>
      </section>

      <nav aria-label="Work categories" className="sticky top-[74px] z-40 border-y border-black/10 bg-[#f7f7f5] md:top-[110px]">
        <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-full h-[75px] bg-[#f7f7f5] transition-opacity duration-200 motion-reduce:transition-none md:h-[111px] ${categoriesPinned ? "opacity-100" : "opacity-0"}`} />
        <div className="scrollbar-hidden mx-auto flex max-w-[1512px] items-center gap-2 overflow-x-auto overscroll-x-contain px-[max(5vw,16px)] py-3">
          {categories.map(({ id, label, count }) => id ? (
            <a key={label} href={`#${id}`} onClick={(event) => scrollToSection(event, id)} aria-current={activeCategory === id ? "location" : undefined} className={`inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-5 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c7379] lg:text-[16px] ${activeCategory === id ? "border-[#0c7379] bg-[#0c7379] text-white" : "border-black/10 text-[#62615e] hover:text-[#111]"}`}>
              {label}{count !== undefined && <span className="text-[12px] opacity-75 lg:text-[14px]">{count}</span>}
            </a>
          ) : (
            <button key={label} type="button" disabled title="This section will be added next" className="inline-flex h-11 shrink-0 cursor-default items-center gap-2 whitespace-nowrap rounded-full border border-black/10 bg-transparent px-5 text-[14px] text-[#62615e] lg:text-[16px]">
              {label}{count !== undefined && <span className="text-[12px] opacity-70 lg:text-[14px]">{count}</span>}
            </button>
          ))}
        </div>
      </nav>

      <section id="graphics" aria-labelledby="our-works-graphics-title" className="scroll-mt-[144px] px-[max(5vw,16px)] py-[clamp(72px,9vw,130px)] md:scroll-mt-[180px]">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-11 grid items-end gap-7 min-[981px]:grid-cols-[1.1fr_.9fr] min-[981px]:gap-x-[60px]">
            <div>
              <p className="mb-3 flex items-center gap-2.5 text-[13px] text-[#62615e] before:h-px before:w-6 before:bg-current">Graphics &amp; motion</p>
              <h2 id="our-works-graphics-title" className="font-urbanist text-[clamp(32px,3.9vw,54px)] leading-[1.08] font-normal tracking-[-.015em] text-balance">Campaigns, posters and <span className="text-[#0c7379]">scroll-stopping social.</span></h2>
            </div>
            <div>
              <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#62615e]">Social media creatives, digital ads, event collaterals and print campaigns for real estate, healthcare, education, retail and hospitality brands.</p>
              <ul aria-label="Creative services" className="mt-[18px] flex list-none flex-wrap gap-2 p-0">
                {["Social media creatives", "Digital ads", "Infographics", "Event collaterals"].map((tag) => <li key={tag} className="rounded-full border border-black/10 px-3 py-[5px] text-[13px] text-[#62615e]">{tag}</li>)}
              </ul>
            </div>
          </div>
          <div ref={grid} onFocusCapture={() => motion.current?.finishTransfer()} className="columns-[4_250px] gap-[14px] max-[760px]:columns-2 max-[760px]:gap-2.5">
            {order.map((index, position) => {
              const work = works[index];
              return (
                <button key={work.id} data-work-id={index} type="button" hidden={!expanded && position >= 12} onClick={(event) => openPreview(index, event.currentTarget)} aria-label={`Open ${work.alt}`} className="group mb-[14px] block w-full cursor-zoom-in break-inside-avoid overflow-hidden rounded-[6px] bg-black/5 p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] max-[760px]:mb-2.5 [&[hidden]]:hidden">
                  <Image src={work.src} alt={work.alt} width={work.width} height={work.height} sizes="(max-width: 760px) 45vw, (max-width: 1100px) 30vw, 320px" className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none" />
                </button>
              );
            })}
          </div>
          <div className="mt-[34px] flex justify-center">
            <button type="button" aria-expanded={expanded} onClick={() => {
              motion.current?.finishTransfer();
              setExpanded(!expanded);
              if (expanded) document.getElementById("graphics").scrollIntoView({ behavior: "instant" });
            }} className="inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-black/15 px-[22px] text-[14px] font-medium transition-colors hover:bg-[#0c7379] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]">{expanded ? "Show less" : "Show all work"} {!expanded && <span className="text-[12px] opacity-60">{works.length}</span>}</button>
          </div>
        </div>
      </section>
      <BrandingSection onOpenPreview={openPreview} previewOpen={Boolean(selection)} />
      <VideoSection previewOpen={Boolean(selection)} />
      <WebsiteSection previewOpen={Boolean(selection)} />
      <CaseStudiesSection />
      <ClientsSection previewOpen={Boolean(selection)} />
      <ProjectCta />
      {selection && <WorkPreview selection={selection} onClose={() => {
        setSelection(null);
        controls.current.previewOpen = false;
        motion.current?.refresh();
      }} />}
    </main>
  );
}
