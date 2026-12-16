"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { works } from "./works";

export default function WorkPreview({ selection, onClose }) {
  const dialog = useRef(null);
  const image = useRef(null);
  const closing = useRef(false);
  const animation = useRef(null);
  const opened = useRef(false);
  const [index, setIndex] = useState(selection.index);
  const items = selection.items || works;
  const work = items[index];

  const animateIn = useCallback(() => {
    const element = image.current;
    if (!element || opened.current) return;
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    opened.current = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = selection.rect;
    animation.current = element.animate([
      { transform: `translate(${from.left - rect.left}px,${from.top - rect.top}px) scale(${from.width / rect.width},${from.height / rect.height})` },
      { transform: "none" },
    ], { duration: 650, easing: "cubic-bezier(.7,0,.2,1)" });
  }, [selection.rect]);

  useEffect(() => {
    const element = dialog.current;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    const frame = requestAnimationFrame(() => {
      if (image.current?.complete) animateIn();
    });
    return () => {
      cancelAnimationFrame(frame);
      animation.current?.cancel();
      element.close();
      document.body.style.overflow = overflow;
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [animateIn]);

  async function close() {
    if (closing.current) return;
    closing.current = true;
    const element = image.current;
    const source = selection.element;
    if (element && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.current?.cancel();
      const rect = element.getBoundingClientRect();
      const back = index === selection.index && source?.isConnected ? source.getBoundingClientRect() : null;
      const to = back && back.width && back.bottom > 0 && back.top < innerHeight
        ? { transform: `translate(${back.left - rect.left}px,${back.top - rect.top}px) scale(${back.width / rect.width},${back.height / rect.height})`, opacity: 1 }
        : { transform: "scale(.96)", opacity: 0 };
      animation.current = element.animate([{ transform: "none", opacity: 1 }, to], { duration: 400, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" });
      try { await animation.current.finished; } catch { /* Unmounted during the exit. */ }
    }
    onClose();
  }

  function step(direction) {
    if (closing.current) return;
    animation.current?.cancel();
    opened.current = true;
    setIndex((current) => (current + direction + items.length) % items.length);
  }

  const buttonClass = "absolute z-10 flex size-11 cursor-pointer items-center justify-center rounded-full bg-[#141414]/85 text-white transition-colors hover:bg-[#0c7379] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]";

  return createPortal(
    <dialog
      ref={dialog}
      aria-label="Work preview"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault(); step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none border-0 bg-[#f7f7f5]/80 p-0 font-mont backdrop:bg-black/10 backdrop:backdrop-blur-md open:flex open:items-center open:justify-center"
    >
      {/* Native image keeps the original artwork available at full resolution. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img key={index} ref={image} src={work.original} alt={work.alt} onLoad={animateIn} width={work.width} height={work.height} className="pointer-events-none h-auto max-h-[80dvh] w-auto max-w-[80vw] origin-top-left rounded-[6px] object-contain shadow-[0_30px_80px_rgba(0,0,0,.3)]" />
      <button type="button" aria-label="Close preview" onClick={close} className={`${buttonClass} top-5 right-5`} autoFocus><X className="size-5" /></button>
      <button type="button" aria-label="Previous artwork" onClick={() => step(-1)} className={`${buttonClass} top-1/2 left-3 -translate-y-1/2 md:left-[3vw]`}><ArrowLeft className="size-5" /></button>
      <button type="button" aria-label="Next artwork" onClick={() => step(1)} className={`${buttonClass} top-1/2 right-3 -translate-y-1/2 md:right-[3vw]`}><ArrowRight className="size-5" /></button>
      <p aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-5 text-center text-[13px] text-[#62615e]">{index + 1} of {items.length}</p>
    </dialog>,
    document.body,
  );
}
