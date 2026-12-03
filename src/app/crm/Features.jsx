"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Add each feature's text below the image in its caption field.
const features = [
  {
    id: "lead-management",
    title: "Lead and Contact Management",
    image: "/crm/features/lead-and-content-management.webp",
    caption: "Maintain customer profiles, contact details, enquiry sources and interaction records in an organised database that authorised team members can access.",
  },
  {
    id: "sales-pipeline",
    title: "Sales Pipeline Tracking",
    image: "/crm/features/sales-pipeline-tracking.webp",
    caption: "Follow opportunities through defined sales stages. Track ongoing discussions, pending quotations and deal status from a central dashboard.",
  },
  {
    id: "follow-up",
    title: "Follow Up and Task Management",
    image: "/crm/features/follow-up-task-mangemnet.webp",
    caption: "Assign responsibilities, schedule follow ups and monitor pending activities so that important customer interactions are less likely to be overlooked.",
  },
  {
    id: "workflow",
    title: "Workflow Automation",
    image: "/crm/features/workflow-automation.webp",
    caption: "Automate suitable repetitive actions, including lead assignment, task notifications and approval workflows, according to your business rules.",
  },
  {
    id: "reports",
    title: "Reports and Dashboards",
    image: "/crm/features/reports-and-dashboards.webp",
    caption: "View relevant information about leads, sales activities, conversion stages and team performance through dashboards designed for different users.",
  },
  {
    id: "access-control",
    title: "User Roles and Access Control",
    image: "/crm/features/user-role-access-control.webp",
    caption: "Define who can view, edit and manage different types of information. Access permissions can be planned around departments, responsibilities and operational requirements.",
  },
];

function FeaturePreview({ feature }) {
  return (
    <figure>
      <div className="relative aspect-[1440/820] overflow-hidden rounded-sm border-2 border-white bg-white shadow-[0_16px_32px_rgba(0,0,0,0.12)]">
        <Image
          src={feature.image}
          alt={`${feature.title} CRM dashboard`}
          fill
          sizes="(max-width: 767px) 90vw, (max-width: 1440px) 50vw, 692px"
          className="object-contain"
        />
      </div>
      <figcaption className="mt-5 min-h-[3.12em] whitespace-pre-line font-almarai text-[14px] leading-[1.56] tracking-[-0.02em] lg:text-[16px]">
        {feature.caption}
      </figcaption>
    </figure>
  );
}

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef([]);

  function handleKeyDown(event, index) {
    let nextIndex;
    if (event.key === "ArrowDown") nextIndex = (index + 1) % features.length;
    else if (event.key === "ArrowUp") nextIndex = (index - 1 + features.length) % features.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = features.length - 1;
    else return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <section aria-labelledby="crm-features-title" className="bg-white text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-[8.25%] lg:py-[104px]">
        <div className="mx-auto max-w-[750px] text-center">
          <h2 id="crm-features-title" className="text-[clamp(30px,3.34vw,48px)] leading-none font-normal tracking-[-0.02em]">
            <span className="bg-[linear-gradient(90deg,#91b4f4_0%,#76d2c0_32%,#fe9966_62%,#f392df_88%,#face55_100%)] bg-clip-text text-transparent">CRM</span>{" "}
            Features That Support Your Daily Operations
          </h2>
          <p className="mx-auto mt-6 max-w-[718px] font-almarai text-[14px] leading-[1.56] tracking-[-0.02em] text-[#484848] lg:text-[16px]">
            The value of a CRM depends on how well its features support everyday work. Accolades Integrated plans CRM functionality around business requirements rather than adding modules that teams may never use.
          </p>
        </div>

        <div className="mt-10 border-t border-[#e5e5e5] md:hidden">
          {features.map((feature, index) => (
            <div key={feature.id} className="border-b border-[#ededed] last:border-b-0">
              <h3>
                <button
                  id={`crm-feature-mobile-title-${feature.id}`}
                  type="button"
                  aria-expanded={activeIndex === index}
                  aria-controls={`crm-feature-mobile-panel-${feature.id}`}
                  onClick={() => setActiveIndex(index)}
                  className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-almarai text-[17px] leading-[1.2] font-bold tracking-[-0.02em] hover:bg-[#fafafa] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0c7379]"
                >
                  <span className={activeIndex === index ? "bg-[linear-gradient(90deg,#91b4f4_0%,#76d2c0_32%,#fe9966_62%,#f392df_88%,#face55_100%)] bg-clip-text text-transparent" : ""}>
                    {feature.title}
                  </span>
                  <ArrowUpRight aria-hidden="true" className={`mr-1 size-5 shrink-0 text-[#ff6b3d] ${activeIndex === index ? "visible" : "invisible"}`} />
                </button>
              </h3>
              <div
                id={`crm-feature-mobile-panel-${feature.id}`}
                role="region"
                aria-labelledby={`crm-feature-mobile-title-${feature.id}`}
                hidden={activeIndex !== index}
                className="pb-6"
              >
                {activeIndex === index && <FeaturePreview feature={feature} />}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 hidden items-start gap-8 md:grid md:grid-cols-[0.8fr_1.2fr] md:gap-[5%] lg:mt-20">
          <div role="tablist" aria-label="CRM features" aria-orientation="vertical" className="border-t border-[#e5e5e5]">
            {features.map((feature, index) => (
              <button
                key={feature.id}
                ref={(element) => { tabs.current[index] = element; }}
                id={`crm-feature-tab-${feature.id}`}
                type="button"
                role="tab"
                aria-selected={activeIndex === index}
                aria-controls={`crm-feature-panel-${feature.id}`}
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 border-b border-[#ededed] py-5 text-left font-almarai text-[17px] leading-[1.2] font-bold tracking-[-0.02em] transition-colors last:border-b-0 hover:bg-[#fafafa] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0c7379] lg:min-h-[83px] lg:py-7 lg:text-[24px]"
              >
                <span className={activeIndex === index ? "bg-[linear-gradient(90deg,#91b4f4_0%,#76d2c0_32%,#fe9966_62%,#f392df_88%,#face55_100%)] bg-clip-text text-transparent" : ""}>
                  {feature.title}
                </span>
                <ArrowUpRight aria-hidden="true" className={`mr-1 size-5 shrink-0 text-[#ff6b3d] lg:size-6 ${activeIndex === index ? "visible" : "invisible"}`} />
              </button>
            ))}
          </div>

          <div className="min-w-0">
            {features.map((feature, index) => (
              <div
                key={feature.id}
                id={`crm-feature-panel-${feature.id}`}
                role="tabpanel"
                aria-labelledby={`crm-feature-tab-${feature.id}`}
                hidden={activeIndex !== index}
                tabIndex={0}
                className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7379]"
              >
                <FeaturePreview feature={feature} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
