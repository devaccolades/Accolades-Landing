"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "What is custom CRM software development?",
    answer: "Custom CRM software development involves creating a customer relationship management system around specific business needs. It can include lead tracking, customer records, sales pipelines, workflow automation, reporting and integrations with existing tools.",
  },
  {
    question: "How is custom CRM software different from ready made CRM software?",
    answer: "Ready made CRMs provide predefined features through standard plans. Custom CRM software is built around your processes, offering flexible workflows and integrations, although it usually involves additional development, setup and maintenance responsibilities.",
  },
  {
    question: "What is the cost of custom CRM software development in Kochi or Mumbai?",
    answer: "CRM development costs depend on the number of modules, users, integrations, data migration and support requirements. Accolades Integrated reviews your project scope before preparing a quotation suited to your business needs.",
  },
  {
    question: "How long does it take to develop a custom CRM system?",
    answer: "Development timelines depend on system complexity, required features, integrations and approvals. A basic lead management CRM generally needs less development than a multi department platform. Timelines are estimated after reviewing project requirements.",
  },
  {
    question: "Can custom CRM software integrate with an existing website?",
    answer: "Yes. Custom CRM software can connect with compatible websites so enquiry form submissions enter your CRM. The approach depends on your website's architecture, available integration methods and how customer information must be handled.",
  },
  {
    question: "Can CRM software be connected with ERP systems?",
    answer: "Yes. Compatible CRM and ERP systems can share customer, sales, order or operational information through suitable integrations. The exact data flow depends on the existing systems, their capabilities and your business requirements.",
  },
  {
    question: "Can employees access CRM software from mobile devices?",
    answer: "Yes. A custom CRM can offer responsive web access on mobile devices. A dedicated mobile application may also be developed if needed, with features and permissions determined during project planning.",
  },
  {
    question: "Do you provide CRM software development services in both Kochi and Mumbai?",
    answer: "Yes. Accolades Integrated provides CRM development services for businesses in Kochi and Mumbai, with offices in both cities. Contact our team to discuss your CRM features, integrations and project requirements.",
  },
  {
    question: "Can customer data be migrated from spreadsheets or an existing CRM?",
    answer: "Yes, migration can be included after assessing existing spreadsheets or CRM data. The work may involve cleaning records, mapping fields, importing information and checking accuracy before the new system goes live.",
  },
  {
    question: "How do we get started with custom CRM software development?",
    answer: "Share how your business manages enquiries, customer records and sales activities. Accolades Integrated will review your requirements, discuss suitable CRM functionality and outline the next steps for planning and development.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section aria-labelledby="crm-faq-heading" className="bg-[#f2f0e9] text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]">
      <div className="mx-auto grid max-w-[1440px] gap-9 px-6 py-16 sm:px-[8.25%] md:grid-cols-[0.8fr_1.4fr] md:gap-[10%] lg:py-20">
        <div>
          <p className="mb-6 text-[16px] lg:text-[20px]">
            <span aria-hidden="true" className="text-[#ffdf00]">✦</span> FAQ
          </p>
          <h2 id="crm-faq-heading" className="text-[clamp(32px,3.34vw,48px)] leading-[1.08] font-medium tracking-[-0.035em]">
            Frequently<br className="hidden md:block" /> Asked<br className="hidden md:block" /> Questions
            <span className="sr-only"> About CRM Software Development</span>
          </h2>
        </div>

        <div className="min-w-0 border-t border-[#e3e3df] font-almarai">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-b border-[#e3e3df]">
                <h3>
                  <button
                    type="button"
                    id={`crm-faq-trigger-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`crm-faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-14 w-full cursor-pointer items-start justify-between gap-5 py-5 text-left text-[14px] leading-[1.5] tracking-[-0.02em] transition-colors hover:text-[#0c777e] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0c777e] lg:text-[16px]"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <Minus aria-hidden="true" className="mt-px size-5 shrink-0" /> : <Plus aria-hidden="true" className="mt-px size-5 shrink-0" />}
                  </button>
                </h3>
                <div
                  id={`crm-faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`crm-faq-trigger-${index}`}
                  hidden={!isOpen}
                  className="pr-8 pb-6 text-[13px] leading-[1.65] tracking-[-0.02em] text-[#58696a] lg:text-[14px]"
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
