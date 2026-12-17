"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { clientLogos } from "../(home)/clientLogos";

const halfway = Math.ceil(clientLogos.length / 2);
const logoRows = [clientLogos.slice(0, halfway), clientLogos.slice(halfway)];

function LogoRow({ logos, reverse, previewOpen }) {
  const viewport = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const element = viewport.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let animation, visible = false, hovered = false, focused = false;
    function update() {
      if (!animation) return;
      if (!visible || hovered || focused || document.hidden || previewOpen) animation.pause();
      else animation.play();
    }
    function configure() {
      animation?.cancel();
      animation = null;
      element.scrollLeft = 0;
      if (reduced.matches) return;
      animation = track.current.animate([
        { transform: "translateX(0)" },
        { transform: "translateX(-50%)" },
      ], { duration: reverse ? 70000 : 60000, iterations: Infinity, easing: "linear", direction: reverse ? "reverse" : "normal" });
      update();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: .1 });
    const enter = (event) => { if (event.pointerType !== "touch") { hovered = true; update(); } };
    const leave = () => { hovered = false; update(); };
    const focus = () => { focused = true; update(); };
    const blur = () => { focused = false; update(); };
    configure();
    observer.observe(element);
    element.addEventListener("pointerenter", enter);
    element.addEventListener("pointerleave", leave);
    element.addEventListener("focusin", focus);
    element.addEventListener("focusout", blur);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", configure);
    return () => {
      animation?.cancel();
      observer.disconnect();
      element.removeEventListener("pointerenter", enter);
      element.removeEventListener("pointerleave", leave);
      element.removeEventListener("focusin", focus);
      element.removeEventListener("focusout", blur);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", configure);
    };
  }, [reverse, previewOpen]);

  return (
    <div ref={viewport} tabIndex={0} role="region" aria-label={`Client logos, row ${reverse ? 2 : 1}. Focus to pause.`} className="scrollbar-hidden overflow-hidden overscroll-x-contain [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0c7379] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
      <div ref={track} data-client-track className="flex w-max">
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} aria-hidden={duplicate ? true : undefined} className={`m-0 flex min-w-[100vw] shrink-0 list-none justify-between gap-[14px] p-0 pr-[14px] ${duplicate ? "motion-reduce:hidden" : ""}`}>
            {logos.map((logo) => (
              <li key={logo.src} className="relative h-[78px] w-[150px] shrink-0 overflow-hidden rounded-[10px] bg-white">
                <div className="absolute inset-x-5 inset-y-[14px]">
                  <Image src={logo.src} alt={duplicate ? "" : logo.alt} fill sizes="110px" className="object-contain" />
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function ClientsSection({ previewOpen }) {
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
    section.current.querySelectorAll("[data-clients-reveal]").forEach((element) => observer.observe(element));
    const finish = () => animations.forEach((animation) => animation.cancel());
    reduced.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", finish);
      finish();
    };
  }, []);

  return (
    <section ref={section} id="clients" aria-labelledby="our-works-clients-title" className="scroll-mt-[144px] border-t border-black/10 py-[clamp(72px,9vw,130px)] md:scroll-mt-[180px]">
      <div className="px-[max(5vw,16px)]">
        <div data-clients-reveal className="mx-auto mb-11 grid max-w-[1320px] items-end gap-7 min-[981px]:grid-cols-[1.1fr_.9fr] min-[981px]:gap-x-[60px]">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[13px] text-[#62615e] before:h-px before:w-6 before:bg-current">Clients</p>
            <h2 id="our-works-clients-title" className="font-urbanist text-[clamp(32px,3.9vw,54px)] leading-[1.08] font-normal tracking-[-.015em] text-balance">Brands that <span className="text-[#0c7379]">keep coming back.</span></h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#62615e]">Some clients have been with us for more than five years — from hotels and hospitals to builders, colleges and manufacturers.</p>
        </div>
      </div>
      <div className="space-y-[14px]">
        {logoRows.map((logos, index) => <LogoRow key={index} logos={logos} reverse={index === 1} previewOpen={previewOpen} />)}
      </div>
      <div className="px-[max(5vw,16px)]">
        <div className="mx-auto max-w-[1320px]">
          <p data-clients-reveal className="mt-9 max-w-[80ch] text-[14px] leading-[1.6] text-[#62615e]">Including <strong className="font-medium text-[#111]">WGH Hotels &amp; Resorts, MGM Muthoot Hospitals, Confident Group, CIDBI, Radisson Blu, Classic Homes, TJP Rubber Industries, English Cafe, RAK Interiors, QIMS</strong> and Cochin HT.</p>
        </div>
      </div>
    </section>
  );
}
