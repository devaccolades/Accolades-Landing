"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Play, Plus, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import NavbarPreview from "./NavbarPreview";
import { aboutGroups, activeNavigation, mainLinks, serviceGroups, whatsappHref, workLinks } from "./newNavbarData";
import styles from "./NewNavbar.module.css";

function Logo() {
  return <Link href="/" className={styles.logo} aria-label="Accolades Integrated home"><Image src="/accolades_logo1.svg" alt="Accolades Integrated" width={284} height={52} priority /></Link>;
}

export default function NewNavbar() {
  const pathname = usePathname();
  const [panel, setPanel] = useState(null);
  const [preview, setPreview] = useState(serviceGroups[0].links[0]);
  const [pill, setPill] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = useRef(null);
  const dialog = useRef(null);
  const mobileClose = useRef(null);
  const triggers = useRef({});
  const hoverTimer = useRef(null);
  const focusFrame = useRef(null);
  const active = activeNavigation(pathname);

  function clearHover() { clearTimeout(hoverTimer.current); }
  function closePanel() { clearHover(); setPanel(null); setPill(null); }
  function movePill(element) { setPill({ left: element.offsetLeft, width: element.offsetWidth }); }
  function openPanel(name) {
    clearHover();
    setPanel(name);
    if (name === "services") setPreview(serviceGroups[0].links[0]);
    if (name === "works") setPreview(workLinks[0]);
    if (triggers.current[name]) movePill(triggers.current[name]);
  }
  function scheduleClose() {
    clearHover();
    // Keep a keyboard-open menu available until focus leaves the navigation.
    if (!nav.current?.contains(document.activeElement)) hoverTimer.current = setTimeout(closePanel, 220);
  }
  function hoverItem(event, item) {
    if (event.pointerType !== "mouse") return;
    clearHover();
    movePill(event.currentTarget);
    if (item.panel) {
      if (panel !== item.panel) hoverTimer.current = setTimeout(() => openPanel(item.panel), panel ? 0 : 90);
    } else {
      hoverTimer.current = setTimeout(() => setPanel(null), 120);
    }
  }
  function closeMobile() { dialog.current?.close(); setMobileOpen(false); }
  function followLink() { closePanel(); closeMobile(); }
  function openMobile() {
    closePanel();
    dialog.current?.showModal();
    setMobileOpen(true);
    mobileClose.current?.focus();
  }
  function workHref(href) { return pathname === "/our-works" ? href.replace("/our-works", "") : href; }

  useEffect(() => {
    clearTimeout(hoverTimer.current);
    setPanel(null);
    setPill(null);
    dialog.current?.close();
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; };
  }, [mobileOpen]);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 981px)");
    function onResize() {
      clearTimeout(hoverTimer.current);
      setPanel(null);
      setPill(null);
      if (breakpoint.matches) { dialog.current?.close(); setMobileOpen(false); }
    }
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      clearTimeout(hoverTimer.current);
      cancelAnimationFrame(focusFrame.current);
    };
  }, []);

  useEffect(() => {
    if (!panel) return;
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      clearTimeout(hoverTimer.current);
      setPanel(null);
      setPill(null);
      triggers.current[panel]?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [panel]);

  function renderLink(item, index, isWork = false) {
    const selected = panel !== "about" && preview.title === item.title;
    return <Link key={item.href} href={isWork ? workHref(item.href) : item.href} prefetch={false}
      className={`${styles.subLink} ${isWork ? styles.workLink : ""} ${selected ? styles.selected : ""}`}
      style={{ "--i": index }} onClick={followLink}
      onPointerEnter={() => { if (panel !== "about") setPreview(item); }}
      onFocus={() => { if (panel !== "about") setPreview(item); }}>
      {isWork && <span className={styles.thumbnail}>{item.image ? <Image src={item.image} alt="" fill sizes="44px" /> : item.thumbnail === "play" ? <Play size={18} /> : item.thumbnail}</span>}
      <span><b>{item.title}{!isWork && <ArrowRight size={15} aria-hidden="true" />}</b>{isWork && <small>{item.description}</small>}</span>
    </Link>;
  }

  function mobileGroup(group) {
    return <div className={styles.mobileGroup} key={group.title}>
      <div className={styles.mobileGroupHeading}><b>{group.title}</b>{group.description && <small>{group.description}</small>}</div>
      <div className={styles.mobileList}>{group.links.map((item) => <Link href={item.href} prefetch={false} key={item.href} onClick={followLink}>
        <span>{item.title}</span><ArrowRight size={18} aria-hidden="true" />
      </Link>)}</div>
    </div>;
  }

  return <>
    {panel && <button type="button" className={styles.scrim} aria-label="Close navigation dropdown" tabIndex={-1} onClick={closePanel} />}
    <nav ref={nav} aria-label="Main navigation" className={`${styles.nav} font-mont`}
      onPointerEnter={clearHover} onPointerLeave={scheduleClose}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) closePanel(); }}>
      <Logo />
      <div className={styles.menu}>
        <span aria-hidden="true" className={styles.pill} style={{ width: pill?.width ?? 0, transform: `translateX(${pill?.left ?? 0}px)`, opacity: pill ? 1 : 0 }} />
        {mainLinks.map((item) => {
          const selected = active === (item.panel || item.href);
          const shared = { className: `${styles.mainLink} ${selected ? styles.active : ""}`, onPointerEnter: (event) => hoverItem(event, item) };
          return item.panel ? <button {...shared} key={item.panel} type="button" ref={(element) => { triggers.current[item.panel] = element; }}
            id={`new-nav-trigger-${item.panel}`} aria-expanded={panel === item.panel} aria-controls={`new-nav-${item.panel}`}
            onClick={() => { if (panel === item.panel) closePanel(); else openPanel(item.panel); }}
            onKeyDown={(event) => {
              if (event.key !== "ArrowDown") return;
              event.preventDefault(); openPanel(item.panel);
              focusFrame.current = requestAnimationFrame(() => nav.current?.querySelector(`#new-nav-${item.panel} a`)?.focus());
            }}>
            {item.title}<ChevronDown size={13} aria-hidden="true" />
          </button> : <Link {...shared} key={item.href} href={item.href} aria-current={selected ? "page" : undefined} onClick={closePanel}>{item.title}</Link>;
        })}
      </div>
      <div className={styles.actions}>
        <a className={styles.whatsapp} href={whatsappHref} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" />WhatsApp</a>
        <button type="button" className={styles.burger} aria-label="Open menu" aria-expanded={mobileOpen} aria-controls="new-nav-mobile" onClick={openMobile}><i /><i /><i /></button>
      </div>

      <div id="new-nav-services" role="region" aria-labelledby="new-nav-trigger-services" hidden={panel !== "services"} className={`${styles.panel} ${styles.servicesPanel}`}>
        {panel === "services" && <><div className={styles.panelGrid}>
          {serviceGroups.map((group, index) => <div className={styles.group} key={group.title}><h2>{group.title}</h2><p>{group.description}</p>{group.links.map((item, i) => renderLink(item, index * 4 + i))}</div>)}
          <NavbarPreview item={preview} />
        </div><div className={styles.panelFooter}>
          <span><Link href="/ai-by-accolades-integrated" onClick={followLink}>AI by Accolades Integrated</Link> <span className={styles.badge}>NEW</span></span>
          <span>Not sure where to start? <a href="tel:+919048689977" onClick={closePanel}>Get a free brand audit <ArrowRight size={15} /></a></span>
        </div></>}
      </div>
      <div id="new-nav-works" role="region" aria-labelledby="new-nav-trigger-works" hidden={panel !== "works"} className={`${styles.panel} ${styles.worksPanel}`}>
        {panel === "works" && <div className={styles.panelGrid}>
          {[workLinks.slice(0, 3), workLinks.slice(3)].map((links, index) => <div className={styles.group} key={index}>{links.map((item, i) => renderLink(item, index * 3 + i, true))}</div>)}
          <NavbarPreview item={preview} />
        </div>}
      </div>
      <div id="new-nav-about" role="region" aria-labelledby="new-nav-trigger-about" hidden={panel !== "about"} className={`${styles.panel} ${styles.aboutPanel}`}>
        {panel === "about" && <div className={styles.panelGrid}>
          {aboutGroups.map((group, index) => <div className={styles.group} key={group.title}><h2>{group.title}</h2>{group.links.map((item, i) => renderLink(item, index * 4 + i))}</div>)}
          <div className={styles.aboutPreview}><div><b>Digital, creative &amp; web under one roof.</b><p>Kochi · Calicut · Trivandrum · Bengaluru · Mumbai</p></div><Link href="/contact-us" onClick={followLink}>Talk to us <ArrowRight size={16} /></Link></div>
        </div>}
      </div>
    </nav>

    <dialog ref={dialog} id="new-nav-mobile" className={`${styles.mobileDialog} font-mont`} aria-label="Navigation menu" onClose={() => setMobileOpen(false)}>
      <div className={styles.mobileHeader}><div className={styles.nav}>
        <div onClick={closeMobile}><Logo /></div>
        <button ref={mobileClose} type="button" className={styles.closeButton} aria-label="Close menu" onClick={closeMobile}><X size={22} /></button>
      </div></div>
      <nav aria-label="Mobile navigation">
        <Link href="/" className={styles.mobileTop} onClick={followLink}>Home</Link>
        <details><summary>Services <Plus size={24} aria-hidden="true" /></summary><div className={styles.mobileSub}>
          {serviceGroups.map(mobileGroup)}
          {mobileGroup({ title: "More from Accolades", links: [{ title: "AI by Accolades Integrated", href: "/ai-by-accolades-integrated" }] })}
        </div></details>
        <details><summary>Our Works <Plus size={24} aria-hidden="true" /></summary><div className={styles.mobileSub}><div className={styles.mobileList}>
          {workLinks.map((item) => <Link key={item.href} href={workHref(item.href)} onClick={followLink} prefetch={false}><span>{item.title}<small>{item.description}</small></span><ArrowRight size={18} aria-hidden="true" /></Link>)}
        </div></div></details>
        <details><summary>About Us <Plus size={24} aria-hidden="true" /></summary><div className={styles.mobileSub}>{aboutGroups.map(mobileGroup)}</div></details>
        <Link href="/contact-us" className={styles.mobileTop} onClick={followLink}>Contact Us</Link>
        <Link href="/blogs" className={styles.mobileTop} onClick={followLink}>Blogs</Link>
      </nav>
      <div className={styles.mobileEnd}>
        <Link href="/contact-us" onClick={followLink}>Talk to us <ArrowRight size={18} /></Link>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={followLink}><FaWhatsapp aria-hidden="true" />Chat on WhatsApp</a>
        <p><a href="tel:+919048100233" onClick={followLink}>+91 90481 00233</a><a href="mailto:mail@accoladesintegrated.com" onClick={followLink}>mail@accoladesintegrated.com</a></p>
      </div>
    </dialog>
  </>;
}
