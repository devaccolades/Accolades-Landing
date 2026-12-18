import { works } from "@/app/our-works/works";
import { brandingWorks } from "@/app/our-works/brandingWorks";
import { videoWorks } from "@/app/our-works/videoWorks";
import { websiteWorks } from "@/app/our-works/websiteWorks";
import { caseStudies } from "@/app/our-works/caseStudies";
import { clientLogos } from "@/app/(home)/clientLogos";

export const whatsappHref = "https://wa.me/919048100233";
const websiteNames = [...websiteWorks.slice(0, 5).map((project) => project.name), `+ ${websiteWorks.length - 5} more live sites`];
const entry = (title, href, description = "", scene, words) => ({ title, href, description, scene, words });

export const serviceGroups = [
  {
    title: "Digital", description: "Get found, get leads, grow.", links: [
      entry("Digital Marketing", "/services/digital-marketing", "Full-funnel strategy across search and social", "funnel"),
      entry("Performance Marketing", "/services/digital-marketing/performance-marketing", "Meta and Google ads measured on leads and sales", "bars"),
      entry("SEO", "/services/digital-marketing/seo", "Rank for what your buyers are searching", "search"),
      entry("SMM", "/services/digital-marketing/smm", "Social content and community that grows", "social"),
      entry("Google Ads", "/services/digital-marketing/search-engine-marketing", "Search campaigns that convert intent", "ad"),
      entry("Content Marketing", "/services/digital-marketing/content-marketing", "Articles, videos and stories that build trust", "words", ["Blogs", "Videos", "Case studies", "Newsletters", "Stories that build trust"]),
    ],
  },
  {
    title: "Creative", description: "Ideas, design and craft.", links: [
      entry("Creative", "/services/creative", "Our full creative studio, under one roof", "words", ["Idea", "Design", "Craft", "Campaign"]),
      entry("Graphics & Motion", "/services/creative/graphics-motion", "Social creatives, ads, explainers and 2D animation", "motion"),
      entry("Branding & Packaging", "/services/creative/branding-packaging", "Logos, identities, packs and brand guidelines", "brand"),
      entry("Video Production", "/services/creative/video-productions", "Corporate films, reels, testimonials and ad films", "film"),
    ],
  },
  {
    title: "Web", description: "Sites and software that work.", links: [
      entry("Web Development", "/services/web-development", "Fast, responsive websites built to convert", "words", websiteNames),
      entry("Fullstack Development", "/services/web-development/fullstack-development", "React, Next.js and Python platforms", "words", ["React", "Next.js", "Python", "APIs & portals"]),
      entry("ERP Software", "/custom-erp-software-development", "Custom ERP built around your process", "words", ["Inventory", "Billing", "HR", "Reports", "Built for you"]),
      entry("CRM Development", "/crm", "Custom CRM software built around your business", "words", ["Leads", "Customers", "Sales pipelines", "Workflows", "Reports"]),
      entry("UI/UX Design", "/ui-ux", "Intuitive digital experiences for websites and applications", "words", ["Research", "Wireframes", "Prototypes", "Interface design"]),
      entry("Mobile App Development", "/mobile-app", "Mobile applications for Android, iOS and cross-platform experiences", "words", ["Android", "iOS", "Flutter", "React Native"]),
      entry("WordPress Development", "/services/web-development/wordpress", "Custom themes, plugins and content workflows", "words", websiteNames),
      entry("Ecommerce Solutions", "/services/web-development/ecommerce", "Stores with checkout, inventory and shipping", "words", ["Catalogue", "Checkout", "Payments", "Shipping"]),
    ],
  },
];

export const aboutGroups = [
  { title: "Company", links: [
    entry("About Us", "/about-us", "Who we are and how we work"),
    entry("Careers", "/careers", "Join the team in Kochi or Mumbai"),
    entry("Case Studies", "/case-studies", "Results we have delivered for clients"),
    entry("Testimonials", "/#testimonials", "What our clients say"),
  ] },
  { title: "Our thinking", links: [
    entry("The Purpose Factor", "/the-purpose-factor"),
    entry("The Knowledge Factor", "/the-knowledge-factor"),
    entry("The Market Factor", "/the-market-factor"),
    entry("Why Digital Creative Web", "/why-digital-creative-web"),
    entry("We are not a family, we are a team", "/we-are-not-a-family-we-are-a-team"),
  ] },
];

export const workLinks = [
  { ...entry("Graphics & social", "/our-works#graphics", `${works.length} pieces`), image: works[3].src },
  { ...entry("Branding & packaging", "/our-works#branding", `${brandingWorks.length} projects`), image: brandingWorks[2].src },
  { ...entry("Video production", "/our-works#video", `${videoWorks.length} films`, "film"), thumbnail: "play" },
  { ...entry("Websites", "/our-works#web", `${websiteWorks.length} live sites`, "words", websiteNames), thumbnail: "www" },
  { ...entry("Case studies", "/our-works#cases", `${caseStudies.length} studies`), image: caseStudies[1].cover },
  { ...entry("Clients", "/our-works#clients", `${clientLogos.length} brands`, "clients"), thumbnail: String(clientLogos.length) },
];

export const previewLogos = clientLogos.slice(0, 6);
export const mainLinks = [
  { title: "Home", href: "/" },
  { title: "Services", panel: "services" },
  { title: "Our Works", panel: "works" },
  { title: "About Us", panel: "about" },
  { title: "Contact Us", href: "/contact-us" },
  { title: "Blogs", href: "/blogs" },
];

export function activeNavigation(pathname) {
  if (pathname === "/our-works") return "works";
  if (pathname?.startsWith("/services") || ["/crm", "/ui-ux", "/mobile-app", "/custom-erp-software-development", "/ai-by-accolades-integrated"].includes(pathname)) return "services";
  if (aboutGroups.some((group) => group.links.some((link) => link.href === pathname))) return "about";
  return pathname?.startsWith("/blogs") ? "/blogs" : pathname;
}
