"use client";

import { useEffect, useRef } from "react";

export default function ScrollAnimations({ children }) {
  const page = useRef(null);

  useEffect(() => {
    const root = page.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !window.IntersectionObserver || !Element.prototype.animate) return;

    const animations = new Map();
    const targets = root.querySelectorAll("[data-scroll-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        animations.get(target)?.play();
        observer.unobserve(target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    targets.forEach((element) => {
      // Leave content above the viewport visible when returning to a scrolled page.
      if (element.getBoundingClientRect().bottom <= 0) return;
      const isImage = element.dataset.scrollReveal === "image";
      const siblings = Array.from(element.parentElement.children).filter((child) => child.hasAttribute("data-scroll-reveal"));
      const delay = Math.min(siblings.indexOf(element), 3) * 70;
      const animation = element.animate([
        { opacity: 0, transform: isImage ? "translateY(24px) scale(0.97)" : "translateY(24px)" },
        { opacity: 1, transform: "none" },
      ], {
        duration: isImage ? 800 : 650,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "both",
      });
      animation.pause();
      animations.set(element, animation);
      animation.onfinish = () => {
        animation.cancel();
        animations.delete(element);
      };
      observer.observe(element);
    });

    // Keyboard navigation must never land on an invisible link or control.
    function revealFocused(event) {
      for (const [element, animation] of animations) {
        if (element.contains(event.target)) {
          animation.cancel();
          animations.delete(element);
          observer.unobserve(element);
        }
      }
    }

    function stopAnimations() {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    }

    function handlePreferenceChange(event) {
      if (event.matches) stopAnimations();
    }

    root.addEventListener("focusin", revealFocused);
    preference.addEventListener("change", handlePreferenceChange);
    return () => {
      stopAnimations();
      root.removeEventListener("focusin", revealFocused);
      preference.removeEventListener("change", handlePreferenceChange);
    };
  }, []);

  return <main ref={page} className="font-mont">{children}</main>;
}
