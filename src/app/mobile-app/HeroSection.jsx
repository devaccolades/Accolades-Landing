import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EnquiryButton } from "../ui-ux/components/EnquiryProvider";

const platforms = [
  { label: "Platform", value: "iOS", position: "top-[5%] right-0" },
  { label: "Platform", value: "Android", position: "top-[30%] left-0" },
  { label: "Approach", value: "Cross-platform", position: "bottom-[14%] left-0" },
];

export default function HeroSection() {
  return (
    <section
      aria-labelledby="mobile-app-hero-title"
      className="relative isolate overflow-hidden bg-[#0b666c] bg-[radial-gradient(ellipse_at_top_left,#19b3c7_0%,#10858e_37%,#0b656b_67%,#032d31_100%)] font-mont text-white"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-8 px-6 pt-[132px] pb-8 sm:px-[5.2%] md:grid-cols-[1fr_1fr] md:gap-4 md:pt-[150px] md:pb-10 lg:gap-8">
        <div data-scroll-reveal className="relative z-10">
          <p className="text-[11px] font-medium tracking-[0.06em] text-[#a4e0e8] lg:text-[13px]">Digital . Creative . Web</p>
          <h1 id="mobile-app-hero-title" className="mt-4 text-[clamp(36px,4.7vw,68px)] leading-[1.02] font-normal tracking-[-0.045em]">
            Mobile App<br />Development<br />Company
          </h1>
          <p className="mt-6 max-w-[620px] text-[clamp(24px,3.1vw,44px)] leading-[1.1] font-normal tracking-[-0.035em] text-[#95d8e1]">
            – Build Apps That Move Your Business Forward
          </p>
          <p className="mt-6 max-w-[570px] text-[14px] leading-[1.6] tracking-[-0.02em] lg:text-[18px]">
            Your customers are on mobile. Make every interaction count.
          </p>
          <div className="mt-7 flex flex-wrap items-stretch gap-3">
            <EnquiryButton className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-[12px] bg-white px-5 py-3 text-[12px] font-bold text-[#064951] shadow-[0_12px_24px_rgba(0,0,0,0.22)] transition-colors hover:bg-[#e3f8fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-[14px]">
              Discuss Your App Idea <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
            </EnquiryButton>
            <Link href="/services/web-development" className="inline-flex min-h-12 items-center justify-center rounded-[12px] border border-white/25 bg-white/10 px-5 py-3 text-[12px] font-bold transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-[14px]">
              Explore Our Web Services
            </Link>
          </div>
        </div>

        <div data-scroll-reveal="image" className="relative mx-auto w-full max-w-[680px]">
          <Image
            src="/mobile-app/hero.png"
            alt="Three mobile app screens showing shopping, premium care bookings and delivery tracking"
            width={646}
            height={563}
            priority
            sizes="(max-width: 767px) 90vw, (max-width: 1440px) 45vw, 646px"
            className="h-auto w-full object-contain"
          />
          <ul aria-label="Supported app platforms" className="m-0 list-none p-0">
            {platforms.map((platform) => (
              <li key={platform.value} className={`absolute min-w-[100px] rounded-[18px] border border-white/25 bg-white/15 px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.05)] backdrop-blur-[10px] sm:min-w-[118px] lg:min-w-[155px] lg:px-4 lg:py-4 ${platform.position}`}>
                <span className="block text-[9px] leading-relaxed text-[#b3e2e8] lg:text-[12px]">{platform.label}</span>
                <span className="mt-1 block text-[13px] leading-tight tracking-[-0.02em] lg:text-[18px]">{platform.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-6 py-5 text-[12px] tracking-[-0.02em] sm:px-[4.4%] sm:text-[14px] lg:py-6 lg:text-[18px]">
          <span>Mobile App Development</span>
          <Link href="/ui-ux" className="shrink-0 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">UI/UX Design</Link>
        </div>
      </div>
    </section>
  );
}
