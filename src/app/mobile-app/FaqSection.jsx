"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";

const faqs = [
  {
    question: "What services does a Mobile App Development Company provide?",
    answer: "A Mobile App Development Company provides application planning, UI/UX design, Android and iOS development, testing, deployment, and maintenance. Services may also include backend systems, third-party integrations, and application performance improvements for businesses.",
  },
  {
    question: "How do I choose a Mobile App Development Company in Kochi?",
    answer: "When selecting a Mobile App Development Company in Kochi, evaluate technical expertise, relevant projects, communication practices, development processes, and support options. Request a detailed proposal covering features, timelines, deliverables, and estimated costs.",
  },
  {
    question: "Does Accolades Integrated offer mobile app development services in Mumbai?",
    answer: "Accolades Integrated has an office in Mumbai and serves businesses across India. Companies seeking a Mobile App Development Company in Mumbai can contact the team to discuss application requirements and project feasibility.",
  },
  {
    question: "How much does mobile app development cost in India?",
    answer: "Mobile app development cost in India depends on platform selection, design complexity, features, integrations, and security requirements. A detailed project scope helps developers estimate costs accurately and identify opportunities for phased development.",
  },
  {
    question: "How long does it take to develop a mobile application?",
    answer: "Mobile app development timelines vary with application complexity, features, integrations, and testing requirements. A basic MVP may take several weeks, while feature-rich applications often require several months of development and testing.",
  },
  {
    question: "What is the difference between native and cross-platform app development?",
    answer: "Native app development creates applications specifically for Android or iOS, while cross-platform development uses shared code across platforms. The right choice depends on performance needs, device features, budget, and maintenance requirements.",
  },
  {
    question: "Can startups hire a Mobile App Development Company in India for MVP development?",
    answer: "Yes. Startups can hire a Mobile App Development Company in India to build a minimum viable product (MVP). An MVP focuses on essential features, enabling early user feedback before further product investment.",
  },
  {
    question: "Do mobile applications require maintenance after launch?",
    answer: "Yes. Mobile app maintenance helps applications remain compatible with operating system updates, address security issues, and resolve bugs. Regular monitoring also identifies performance problems and opportunities to improve functionality over time.",
  },
  {
    question: "Can a mobile application integrate with existing business software?",
    answer: "Yes. Mobile applications can connect with existing CRMs, ERP systems, payment gateways, and databases through suitable APIs. Integration feasibility depends on software compatibility, available documentation, security requirements, and system architecture.",
  },
  {
    question: "Will my app be published on Google Play and the Apple App Store?",
    answer: "Mobile applications can be prepared for submission to Google Play and the Apple App Store. Publication requires developer accounts, policy compliance, testing, and approval by the respective platforms before public availability.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section aria-labelledby="mobile-app-faq-title" className="bg-[#E2F0F1] font-mont text-[#182326]">
      <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-6 py-14 sm:px-[4.2%] md:grid-cols-[0.8fr_1.2fr] md:gap-[5%] lg:py-20">
        <div data-scroll-reveal className="min-w-0">
          <span className="inline-block rounded-full bg-[#e2f0f2] px-3 py-1 text-[10px] font-medium leading-tight text-[#007b89] lg:text-[12px]">faq</span>
          <h2 id="mobile-app-faq-title" className="mt-4 text-[clamp(30px,3.6vw,48px)] leading-[1.08] font-normal tracking-[-0.045em]">
            Frequently Asked<br /><span className="text-[#007b89]">Questions</span>
          </h2>
          <Image
            src="/mobile-app/faq.webp"
            alt="Mobile appointment booking app with available time slots and appointment confirmation"
            width={1200}
            height={1240}
            sizes="(min-width: 1440px) 480px, (min-width: 768px) 36vw, 90vw"
            className="mt-5 h-auto w-full max-w-[480px] rounded-[20px]"
          />
        </div>

        <div className="min-w-0 space-y-2 lg:space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div data-scroll-reveal key={faq.question} className={`rounded-[16px] shadow-[0_1px_5px_rgba(12,119,126,0.07)] transition-colors duration-200 motion-reduce:transition-none ${isOpen ? "bg-transparent" : "bg-white"}`}>
                <h3>
                  <button
                    type="button"
                    id={`mobile-app-faq-trigger-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`mobile-app-faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-14 w-full cursor-pointer items-start justify-between gap-4 rounded-[16px] px-4 py-4 text-left text-[14px] leading-[1.5] font-medium tracking-[-0.025em] hover:text-[#007b89] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007b89] lg:px-5 lg:text-[16px]"
                  >
                    <span>{index + 1}. {faq.question}</span>
                    <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${isOpen ? "bg-[#0c777e] text-white" : "bg-[#e8eeef] text-[#0c777e]"}`}>
                      {isOpen ? <Minus aria-hidden="true" className="size-3.5" /> : <Plus aria-hidden="true" className="size-3.5" />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`mobile-app-faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`mobile-app-faq-trigger-${index}`}
                  hidden={!isOpen}
                  className="px-4 pb-4 text-[13px] leading-[1.7] text-[#61757e] lg:px-5 lg:pb-5 lg:text-[14px]"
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
