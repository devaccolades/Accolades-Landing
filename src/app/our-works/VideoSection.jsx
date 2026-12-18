"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { videoWorks } from "./videoWorks";
import { loadYouTubeApi } from "./youtubeApi";

function ShortPlayer({ video, index, active, reduced, manual, suspended, onActivate }) {
  const frame = useRef(null);
  const mount = useRef(null);
  const player = useRef(null);
  const ready = useRef(false);
  const settings = useRef({ active, reduced, manual, suspended });
  settings.current = { active, reduced, manual, suspended };
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); observer.disconnect(); }
    }, { rootMargin: "240px" });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let cancelled = false, instance;
    const host = mount.current;
    // YouTube replaces this child; React retains ownership of the outer host.
    const target = document.createElement("div");
    host.appendChild(target);
    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      instance = new YT.Player(target, {
        host: "https://www.youtube-nocookie.com",
        width: "100%", height: "100%", videoId: video.id,
        playerVars: {
          autoplay: 0, controls: 1, playsinline: 1, rel: 0,
          loop: 1, playlist: video.id, origin: window.location.origin,
        },
        events: {
          onReady(event) {
            if (cancelled) return;
            player.current = event.target;
            ready.current = true;
            event.target.mute();
            setLoaded(true);
            const current = settings.current;
            if (current.active && !current.suspended && (!current.reduced || current.manual)) event.target.playVideo();
          },
          onStateChange(event) {
            if (cancelled || event.data !== YT.PlayerState.PLAYING) return;
            const current = settings.current;
            if (current.suspended) { event.target.pauseVideo(); return; }
            if (!current.active && document.activeElement !== event.target.getIframe()) {
              event.target.mute();
              event.target.pauseVideo();
              return;
            }
            // A native YouTube play action selects this frame and pauses the others.
            if (!current.active || (current.reduced && !current.manual)) onActivate(index, true);
          },
          onError() { if (!cancelled) setFailed(true); },
        },
      });
      const iframe = instance.getIframe();
      iframe.title = video.title;
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      iframe.setAttribute("allowfullscreen", "");
      iframe.style.cssText = "width:100%;height:100%;border:0;display:block";
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => {
      cancelled = true;
      ready.current = false;
      player.current = null;
      instance?.destroy();
      host.replaceChildren();
    };
  }, [near, video.id, video.title, index, onActivate]);

  useEffect(() => {
    if (!ready.current || !player.current) return;
    if (!active || suspended || (reduced && !manual)) {
      player.current.mute();
      player.current.pauseVideo();
    } else player.current.playVideo();
  }, [active, suspended, reduced, manual]);

  return (
    <div ref={frame} data-video-card={index} onPointerEnter={(event) => { if (event.pointerType === "mouse" && !reduced) onActivate(index); }} onFocusCapture={() => onActivate(index)} className="relative aspect-[9/19] w-[clamp(214px,62vw,320px)] shrink-0 snap-center rounded-[28px] bg-[#1b1b1d] p-[7px] shadow-[0_30px_70px_rgba(0,0,0,.6),inset_0_0_0_1px_rgba(255,255,255,.12)] transition-transform duration-[600ms] ease-[cubic-bezier(.2,.7,.2,1)] min-[761px]:w-[230px] min-[1360px]:nth-1:translate-y-10 min-[1360px]:nth-1:scale-[.86] min-[1360px]:nth-2:translate-y-4 min-[1360px]:nth-2:scale-[.94] min-[1360px]:nth-4:translate-y-4 min-[1360px]:nth-4:scale-[.94] min-[1360px]:nth-5:translate-y-10 min-[1360px]:nth-5:scale-[.86] min-[1360px]:hover:-translate-y-1.5 min-[1360px]:hover:scale-[1.02] min-[1360px]:focus-within:-translate-y-1.5 min-[1360px]:focus-within:scale-[1.02] motion-reduce:transition-none">
      <div className="relative h-full overflow-hidden rounded-[22px] bg-[#111]">
        <div ref={mount} className="absolute inset-0" />
        {!loaded && !failed && (
          <button type="button" aria-label={`Play ${video.title}`} onClick={() => { setNear(true); onActivate(index, true); }} className="absolute inset-0 grid cursor-pointer place-items-center bg-[#111] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#5cc3c8]">
            <Image src={video.poster} alt="" fill sizes="(max-width: 760px) 62vw, 230px" className="object-cover" />
            <span className="relative grid size-12 place-items-center rounded-full bg-black/55 text-white"><Play aria-hidden="true" className="size-5 fill-current" /></span>
          </button>
        )}
        {failed && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#111] p-5 text-center">
            <p className="text-[14px] leading-relaxed text-[#b9b8b4]">Watch this Short on YouTube.</p>
            <a href={video.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[13px] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5cc3c8]">Watch video <ArrowUpRight aria-hidden="true" className="size-4" /></a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VideoSection({ previewOpen }) {
  const section = useRef(null);
  const ratios = useRef(new Map());
  const [active, setActive] = useState(2);
  const [manual, setManual] = useState(null);
  const [reduced, setReduced] = useState(true);
  const [hidden, setHidden] = useState(false);
  const activate = useCallback((index, byUser = false) => {
    setActive(index);
    if (byUser) setManual(index);
  }, []);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = [];
    const change = () => {
      setReduced(preference.matches);
      setManual(null);
      if (preference.matches) animations.forEach((animation) => animation.cancel());
    };
    const visibility = () => setHidden(document.hidden);
    change(); visibility();
    preference.addEventListener("change", change);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => ratios.current.set(Number(entry.target.dataset.videoCard), entry.intersectionRatio));
      setActive((current) => {
        if (ratios.current.get(current) >= .35) return current;
        const visible = [...ratios.current].filter(([, ratio]) => ratio >= .35).sort((a, b) => b[1] - a[1]);
        return visible[0]?.[0] ?? null;
      });
    }, { threshold: [0, .35, .7, 1] });
    section.current.querySelectorAll("[data-video-card]").forEach((element) => observer.observe(element));
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal.unobserve(entry.target);
        if (!preference.matches) animations.push(entry.target.animate([
          { opacity: 0, transform: "translateY(30px)" },
          { opacity: 1, transform: "translateY(0)" },
        ], { duration: 900, easing: "cubic-bezier(.2,.7,.2,1)" }));
      });
    }, { threshold: .12 });
    section.current.querySelectorAll("[data-video-reveal]").forEach((element) => reveal.observe(element));
    return () => {
      observer.disconnect(); reveal.disconnect();
      preference.removeEventListener("change", change);
      document.removeEventListener("visibilitychange", visibility);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <section ref={section} id="video" aria-labelledby="our-works-video-title" className="relative scroll-mt-[144px] overflow-hidden border-b border-white/10 bg-[#060607] px-[max(5vw,16px)] py-[clamp(72px,9vw,130px)] text-[#f4f3f0] md:scroll-mt-[180px]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -bottom-[40%] -left-[10%] h-[70%] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.07),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1320px]">
        <div data-video-reveal className="mb-11 grid items-end gap-7 min-[981px]:grid-cols-[1.1fr_.9fr] min-[981px]:gap-x-[60px]">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[13px] text-[#8f8e8a] before:h-px before:w-6 before:bg-current">Video production · Glimpses</p>
            <h2 id="our-works-video-title" className="font-urbanist text-[clamp(32px,3.9vw,54px)] leading-[1.08] font-normal tracking-[-.015em] text-balance">Films that captivate, <span className="text-[#5cc3c8]">convert and communicate.</span></h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-[1.6] text-[#8f8e8a]">A few frames from our film unit: brand films, reels, testimonials and ads, shot, edited and finished in-house. Use the video controls to play and turn on sound.</p>
        </div>
        <div aria-label="Video production Shorts" className="scrollbar-hidden -mx-[max(5vw,16px)] mt-2.5 mb-[50px] flex snap-x snap-mandatory items-center gap-[clamp(10px,2vw,26px)] overflow-x-auto overscroll-x-contain px-[max(5vw,16px)] pt-5 pb-[60px] min-[1360px]:mx-0 min-[1360px]:justify-center min-[1360px]:overflow-visible min-[1360px]:px-0">
          {videoWorks.map((video, index) => <ShortPlayer key={video.id} video={video} index={index} active={active === index} reduced={reduced} manual={manual === index} suspended={previewOpen || hidden} onActivate={activate} />)}
        </div>
        <div data-video-reveal className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-t border-white/10 pt-[30px]">
          <p className="flex flex-wrap gap-x-[26px] gap-y-2 text-[14px] leading-relaxed text-[#8f8e8a]"><span className="text-[#f4f3f0]">We make</span><span>Corporate films · Social reels · Testimonial videos · Ad films · Product explainers</span></p>
          <Link href="/video-production" className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-[#0c7379] px-[22px] py-2 text-[14px] font-medium text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5cc3c8] motion-reduce:transform-none">View full video production <ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link>
        </div>
      </div>
    </section>
  );
}
