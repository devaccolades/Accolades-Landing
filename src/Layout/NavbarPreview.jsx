import Image from "next/image";
import { Heart } from "lucide-react";
import { previewLogos } from "./newNavbarData";
import styles from "./NewNavbar.module.css";

function Scene({ item }) {
  if (item.image) return <Image src={item.image} alt="" fill sizes="300px" className={styles.previewImage} />;
  switch (item.scene) {
    case "funnel":
      return <><div className={styles.funnel}>{["Reach", "Engage", "Leads", "Customers"].map((word, i) => <div key={word} style={{ "--i": i, "--width": `${100 - i * 20}%` }}>{word}</div>)}</div><p>SEO · Ads · Social · Content</p></>;
    case "bars":
      return <><div className={styles.bars}>{[28, 40, 34, 52, 61, 58, 80].map((height, i) => <i key={i} style={{ "--i": i, height: `${height}%` }} />)}</div><div className={styles.words}><span>Meta Ads</span><span>Google Ads</span></div><p>Tracked to every lead.</p></>;
    case "search":
      return <><div className={styles.search}><span>digital marketing agency in kochi</span><i /></div><div className={styles.searchResult}><small>accoladesintegrated.com</small><strong>Accolades Integrated</strong><i /><i /></div></>;
    case "ad":
      return <><div className={styles.ad}><small><b>Sponsored</b> · accoladesintegrated.com</small><strong>The ad your buyer clicks first</strong><i /><i /><div>{["Call now", "Get a quote", "Visit site"].map((text) => <span key={text}>{text}</span>)}</div></div><p>Keywords · Bids · Landing pages</p></>;
    case "social":
      return <><div className={styles.feed}>{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ "--i": i }} />)}<span><Heart size={18} fill="currentColor" /></span></div><p>Instagram · Facebook · LinkedIn</p></>;
    case "motion":
      return <><div className={styles.shapes}><i /><i /><i /></div><div className={styles.words}><span>Explainers</span><span>2D animation</span><span>Logo animation</span></div></>;
    case "brand":
      return <><div className={styles.brandKit}><b>Aa</b><div>{["#0c7379", "#5cc3c8", "#e9e4d8", "#1c1c1c"].map((color, i) => <i key={color} style={{ background: color, "--i": i }} />)}</div></div><div className={styles.words}><span>Logo</span><span>Packaging</span><span>Brand guidelines</span></div></>;
    case "film":
      return <><div className={styles.timecode}><i /> REC <span>00:00:12:08</span></div><div className={styles.timeline}>{[[22, 30, 18, 30], [48, 52]].map((track, row) => <div key={row}>{track.map((width, i) => <i key={i} style={{ flex: width, "--i": i }} />)}</div>)}<span /></div><div className={styles.words}><span>Script. Shoot.</span><span>Edit. Grade.</span></div></>;
    case "clients":
      return <div className={styles.logoGrid}>{previewLogos.map((logo) => <div key={logo.src}><Image src={logo.src} alt="" fill sizes="100px" /></div>)}</div>;
    default:
      return <div className={styles.words}>{item.words?.map((word, i) => <span key={word} style={{ "--i": i }}>{word}</span>)}</div>;
  }
}

export default function NavbarPreview({ item }) {
  return <div className={styles.preview} aria-hidden="true">
    <div key={item.title} className={`${styles.scene} ${item.image ? styles.imageScene : ""}`}><Scene item={item} /></div>
    <div className={styles.caption}><b>{item.title}</b><small>{item.description}</small></div>
  </div>;
}
