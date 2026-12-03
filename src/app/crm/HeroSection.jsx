import Image from "next/image";
import EnquiryProvider, { EnquiryButton } from "../ui-ux/components/EnquiryProvider";

export default function HeroSection() {
  return (
    <EnquiryProvider>
      <section
        aria-labelledby="crm-hero-title"
        className="relative isolate w-full overflow-hidden bg-[#080b0c] bg-[url('/crm/bg.svg')] bg-cover bg-bottom bg-no-repeat text-white [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]"
      >
        <div className="mx-auto max-w-[1440px] pt-[120px] md:pt-[137px]">
          <div className="px-5 text-center sm:px-8">
            <h1
              id="crm-hero-title"
              className="mx-auto max-w-[838px] text-[clamp(32px,4.45vw,64px)] leading-[1.05] font-normal tracking-[-0.02em] md:leading-none"
            >
              <span className="sm:block">Custom CRM Software</span>{" "}
              <span className="sm:block">Development Services in</span>{" "}
              <span className="sm:block">Kochi &amp; Mumbai</span>
            </h1>

            <p className="mx-auto mt-[22px] max-w-[719px] text-[14px] leading-[1.56] font-medium tracking-[-0.02em] sm:text-[16px]">
              Accolades Integrated develops custom CRM software that brings customer
              information, sales activities and business workflows into one connected
              system. With offices in Kochi and Mumbai, we build solutions around how
              your business actually operates.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-2 sm:mt-10 sm:flex-row sm:gap-[25px]">
              <EnquiryButton className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-[10px] bg-[#ff6b3d] px-4 py-3 text-[14px] font-bold text-white shadow-[0_8px_17px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#ed572a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Discuss Your CRM Requirements
                <Image src="/crm/arrow-up-right.svg" width={16} height={16} alt="" aria-hidden="true" />
              </EnquiryButton>
              <a href="tel:+919048100233" className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-sm px-1 py-3 text-[14px] font-bold text-white underline underline-offset-2 transition-colors hover:text-[#ffb59e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Request a Callback
              </a>
            </div>
          </div>

          {/* The exports include transparent padding and the phone's shadow. */}
          <div className="relative mt-[30px] aspect-[1440/703]" aria-label="CRM dashboard on desktop and mobile">
            <Image
              src="/crm/MacBook Pro 15.svg"
              alt="CRM desktop dashboard with lead tracking, follow-ups and sales performance"
              width={1098}
              height={664}
              priority
              unoptimized
              className="absolute top-0 left-[1.46%] h-auto w-[76.25%]"
            />
            <Image
              src="/crm/Iphone 14 - 1.png"
              alt="CRM mobile dashboard showing follow-ups, assigned leads and active leads"
              width={359}
              height={734}
              sizes="(max-width: 1440px) 25vw, 359px"
              priority
              className="absolute top-[11.24%] left-[71.18%] h-auto w-[24.93%]"
            />
          </div>
        </div>
      </section>
    </EnquiryProvider>
  );
}
