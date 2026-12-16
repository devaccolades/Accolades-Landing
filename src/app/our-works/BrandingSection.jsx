"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { brandingWorks } from "./brandingWorks";

export default function BrandingSection({ onOpenPreview, previewOpen }) {
  const stage = useRef(null);
  const drawing = useRef(null);
  const face = useRef(null);
  const progress = useRef(null);
  const [active, setActive] = useState(0);
  const [displayed, setDisplayed] = useState(0);
  const [inView, setInView] = useState(false);
  const [entered, setEntered] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [hidden, setHidden] = useState(false);
  const current = brandingWorks[active];
  const artwork = brandingWorks[displayed];
  const canPlay = inView && !hovering && !focused && !paused && !previewOpen && !reduced && !hidden;

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduced(preference.matches);
    const updateVisibility = () => setHidden(document.hidden);
    updatePreference();
    updateVisibility();
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setEntered(true);
    }, { threshold: .35 });
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (active === displayed) return;
    if (!entered || reduced) {
      setDisplayed(active);
      return;
    }
    const animation = face.current.animate([
      { clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" },
    ], { duration: 420, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" });
    animation.onfinish = () => setDisplayed(active);
    return () => { animation.onfinish = null; animation.cancel(); };
  }, [active, displayed, entered, reduced]);

  useEffect(() => {
    if (!entered || reduced) return;
    const animations = [];
    drawing.current.querySelectorAll("path").forEach((path, index) => {
      animations.push(path.animate([
        { strokeDashoffset: 1 }, { strokeDashoffset: 0 },
      ], { duration: 1100, delay: [0, 350, 550][index], easing: "cubic-bezier(.6,0,.2,1)", fill: "backwards" }));
    });
    drawing.current.querySelectorAll("text").forEach((text) => {
      animations.push(text.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 800, fill: "backwards" }));
    });
    animations.push(face.current.animate([
      { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" },
    ], { duration: 1000, delay: 750, easing: "cubic-bezier(.7,0,.2,1)", fill: "backwards" }));
    return () => animations.forEach((animation) => animation.cancel());
  }, [displayed, entered, reduced]);

  useEffect(() => {
    if (!canPlay) return;
    const animation = progress.current.animate([
      { transform: "scaleX(0)" }, { transform: "scaleX(1)" },
    ], { duration: 5200, easing: "linear", fill: "forwards" });
    animation.onfinish = () => setActive((index) => (index + 1) % brandingWorks.length);
    return () => { animation.onfinish = null; animation.cancel(); };
  }, [active, canPlay]);

  return (
    <section id="branding" aria-labelledby="our-works-branding-title" className="scroll-mt-[144px] border-y border-[#1e1914]/15 bg-[#ece8e1] px-[max(5vw,16px)] py-[clamp(72px,9vw,130px)] md:scroll-mt-[180px]">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-11 grid items-end gap-7 min-[981px]:grid-cols-[1.1fr_.9fr] min-[981px]:gap-x-[60px]">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[13px] text-[#5f5a52] before:h-px before:w-6 before:bg-current">Branding &amp; packaging</p>
            <h2 id="our-works-branding-title" className="font-urbanist text-[clamp(32px,3.9vw,54px)] leading-[1.08] font-normal tracking-[-.015em]">From dieline <span className="text-[#0c7379]">to shelf.</span></h2>
          </div>
          <div>
            <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#5f5a52]">Logo design, packaging, brand guidelines and complete rebrands. A typical branding project runs four to eight weeks, from discovery to final files.</p>
            <ul aria-label="Branding services" className="mt-[18px] flex list-none flex-wrap gap-2 p-0">
              {["Logo design", "Packaging design", "Brand guidelines", "Rebranding"].map((tag) => <li key={tag} className="rounded-full border border-[#1e1914]/15 px-3 py-[5px] text-[13px] text-[#5f5a52]">{tag}</li>)}
            </ul>
          </div>
        </div>

        <div
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovering(true); }}
          onPointerLeave={() => setHovering(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
          className="grid items-stretch gap-[clamp(28px,5vw,80px)] border-t border-[#1e1914]/15 pt-[clamp(28px,4vw,48px)] min-[861px]:grid-cols-[1.15fr_.85fr]"
        >
          <button
            ref={stage}
            id="branding-stage"
            type="button"
            aria-label={`Open ${artwork.brand} ${artwork.title} packaging full size`}
            onClick={() => onOpenPreview(displayed, face.current, brandingWorks)}
            className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-[4px] bg-[radial-gradient(ellipse_70%_60%_at_50%_38%,#fbfaf7_0%,#f1eee8_55%,#e3ded5_100%)] p-0 text-left ring-1 ring-inset ring-[#1e1914]/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379] min-[861px]:max-h-[calc(100svh-190px)] min-[861px]:min-h-[420px]"
          >
            <span className="absolute top-1/2 left-1/2 aspect-[254/280] h-[90%] max-w-[86%] -translate-x-1/2 -translate-y-1/2 min-[861px]:h-[88%]">
              <svg ref={drawing} viewBox="0 0 254 280" aria-hidden="true" className="absolute inset-0 size-full overflow-visible [&_path]:fill-none [&_path]:[vector-effect:non-scaling-stroke] [&_path]:[stroke-dasharray:1] [&_path]:[stroke-dashoffset:0]">
                <path pathLength="1" d="M40 48L52 20H188L200 48H224L236 58V238L224 248H200L188 276H52L40 248H16L4 238V58L16 48Z" className="stroke-[#2b2620] stroke-1 opacity-50" />
                <path pathLength="1" d="M40 48H200M40 248H200M40 48V248M200 48V248M16 48V248M224 48V248" className="stroke-[#0c7379] stroke-1 opacity-70" />
                <path pathLength="1" d="M40 15V5M200 15V5M40 10H200M241 48H251M241 248H251M246 48V248" className="stroke-[#2b2620] stroke-[.8] opacity-35" />
                <text x="120" y="2" textAnchor="middle" className="fill-[#6d665c] text-[9px] font-medium">W</text>
                <text x="252" y="151" textAnchor="start" className="fill-[#6d665c] text-[9px] font-medium">H</text>
              </svg>
              <span ref={face} className="absolute top-[17.14%] left-[15.75%] h-[71.43%] w-[62.99%] overflow-hidden rounded-[2px] shadow-[0_30px_50px_-18px_rgba(30,22,12,.35),0_2px_6px_rgba(30,22,12,.12)]">
                <Image src={artwork.src} alt={artwork.alt} fill sizes="(max-width: 860px) 60vw, 400px" className="object-cover" />
              </span>
            </span>
            <span aria-hidden="true" className="absolute bottom-[2.5%] left-1/2 h-[14px] w-[min(40%,280px)] -translate-x-1/2 rounded-full bg-[radial-gradient(rgba(30,22,12,.22),transparent_70%)]" />
            <span aria-hidden="true" className="absolute bottom-4 left-[18px] text-[12px] font-medium text-[#6d665c] tabular-nums">{String(active + 1).padStart(2, "0")} / {String(brandingWorks.length).padStart(2, "0")}</span>
          </button>

          <div className="flex min-w-0 flex-col">
            <div className="border-b border-[#1e1914]/15 pb-[22px]">
              <p className="mb-1.5 text-[13px] text-[#0c7379]">{current.brand} · Packaging design</p>
              <h3 className="font-urbanist text-[clamp(30px,3.2vw,44px)] leading-[1.08] font-normal tracking-[-.015em]">{current.title}</h3>
            </div>
            <ol aria-label="Packaging projects" className="m-0 list-none p-0">
              {brandingWorks.map((project, index) => (
                <li key={project.id}>
                  <button
                    type="button" aria-label={`Show ${project.title}`} aria-pressed={active === index} aria-controls="branding-stage"
                    onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}
                    onFocus={() => setActive(index)} onClick={() => setActive(index)}
                    className={`group relative grid w-full cursor-pointer grid-cols-[40px_minmax(0,1fr)_52px] items-center gap-4 border-b border-[#1e1914]/15 py-[14px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c7379] ${active === index ? "text-[#0c7379]" : "text-[#6d665c]"}`}
                  >
                    <span className="text-[12px] font-medium tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    <span className={`font-urbanist text-[17px] leading-[1.3] font-medium text-[#2b2620] transition-transform duration-300 motion-reduce:transition-none ${active === index ? "translate-x-1.5" : ""}`}>{project.title}</span>
                    <span className={`relative h-10 w-[52px] overflow-hidden rounded-[2px] transition-[filter,opacity] duration-300 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none ${active === index ? "opacity-100 grayscale-0" : "opacity-55 grayscale"}`}>
                      <Image src={project.src} alt="" fill sizes="52px" className="object-cover" />
                    </span>
                    {active === index && <span ref={progress} aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-[#0c7379]" />}
                  </button>
                </li>
              ))}
            </ol>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-5">
              <p className="max-w-[34ch] text-[13px] leading-relaxed text-[#6d665c]">Hover or tap a project to see it, click the stage to view it full size.</p>
              <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[#1e1914]/15 px-3 text-[11px] text-[#6d665c] hover:text-[#0c7379] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c7379]">
                {paused ? <Play aria-hidden="true" className="size-3" /> : <Pause aria-hidden="true" className="size-3" />}{paused ? "Play projects" : "Pause projects"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
