import Image from "next/image";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { EnquiryButton } from "../ui-ux/components/EnquiryProvider";

export default function ConsultationSection() {
  return (
    <section aria-labelledby="mobile-app-consultation-title" className="relative isolate overflow-hidden bg-[#063e42] font-mont text-white">
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-14 sm:px-[4.2%] md:py-16 lg:py-20">
        <div data-scroll-reveal className="max-w-[600px] md:w-[44%]">
          <span className="inline-block rounded-full border border-white/15 bg-white/15 px-3 py-1 text-[10px] font-medium leading-tight text-[#c2e6e9] lg:text-[12px]">let’s talk</span>
          <h2 id="mobile-app-consultation-title" className="mt-5 text-[clamp(32px,4vw,54px)] leading-[1.08] font-normal tracking-[-0.045em]">
            Have an App Idea? Let’s Turn It into a Practical Digital Solution.
          </h2>
          <div className="mt-6 space-y-4 text-[13px] leading-[1.65] text-[#c2dadd] lg:text-[16px]">
            <p>Whether you’re launching a new product or improving existing operations, Accolades Integrated can help you explore the right mobile application approach.</p>
            <p>Share your requirements with our team and discuss your project goals, essential features, and next steps.</p>
          </div>
          <EnquiryButton className="mt-5 inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-[12px] bg-white px-5 py-3 text-[12px] font-bold text-[#064951] shadow-[0_10px_22px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#e3f8fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:text-[14px]">
            Request a Project Consultation <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </EnquiryButton>
          <address className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] font-medium not-italic lg:text-[13px]">
            <a href="mailto:mail@accoladesintegrated.com" className="inline-flex min-w-0 items-center gap-2 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Mail aria-hidden="true" className="size-4 shrink-0 text-[#a2dce3]" /><span className="break-all">mail@accoladesintegrated.com</span>
            </a>
            <a href="tel:+919048100233" className="inline-flex items-center gap-2 rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              <Phone aria-hidden="true" className="size-4 shrink-0 text-[#a2dce3]" />+91 90481 00233
            </a>
          </address>
        </div>
      </div>

      <div className="relative mt-6 aspect-[4/3] [mask-image:linear-gradient(to_bottom,transparent,black_20%)] md:absolute md:inset-0 md:-z-10 md:mt-0 md:aspect-auto md:[mask-image:none]">
        <Image src="/mobile-app/lets-talk.webp" alt="Mobile app dashboard and lock screen with appointment and delivery notifications" fill sizes="100vw" className="object-cover object-right md:object-center" />
        <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(3,48,52,0.65)_0%,rgba(3,48,52,0.4)_38%,transparent_65%)] md:block" />
      </div>
    </section>
  );
}
