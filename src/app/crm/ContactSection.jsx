"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Mail, PhoneCall, TreePalm } from "lucide-react";

const offices = {
  Kochi: {
    title: "Kochi Corporate Office",
    address: "Rahmath Building, AKG Vayanasala Road, Chakkaraparambu, Vennala, Kochi, Kerala 682028",
    phone: "+91 90481 00233",
    tel: "+919048100233",
  },
  Mumbai: {
    title: "Mumbai Office",
    address: "Corporate Corner, Sunder Nagar, Malad West, Mumbai, Maharashtra 400064",
    phone: "+91 90726 19925",
    tel: "+919072619925",
  },
};

const inputClass = "mt-2 block w-full rounded-none border-b border-[#e5e5e5] bg-transparent py-3 text-[16px] outline-none transition-colors focus:border-[#008391]";

export default function ContactSection() {
  const [city, setCity] = useState("Kochi");
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const submitting = useRef(false);
  const office = offices[city];

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    submitting.current = true;
    setStatus({ type: "loading", message: "" });
    try {
      const response = await fetch("/api/crm-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to send your enquiry. Please try again.");
      form.reset();
      setStatus({ type: "success", message: "Thank you! Your CRM consultation request has been sent. Our team will be in touch." });
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Unable to send your enquiry. Please try again." });
    } finally {
      submitting.current = false;
    }
  }

  return (
    <section id="crm-contact" aria-labelledby="crm-contact-title" className="bg-white text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 pt-16 pb-8 sm:px-[8.25%] md:grid-cols-[0.9fr_1.1fr] md:gap-[8%] lg:pt-20 lg:pb-10">
        <div>
          <h2 id="crm-contact-title" className="text-[clamp(30px,3.34vw,48px)] leading-none font-normal tracking-[-0.025em]">Ready to Build a CRM Around Your Business?</h2>
          <div className="mt-6 space-y-3 font-almarai text-[14px] leading-[1.65] tracking-[-0.02em]">
            <p>Your CRM should support the way your team works, not create another layer of administrative work.</p>
            <p>Whether you need a new CRM platform, better lead management or integration with existing business applications, Accolades Integrated can help you explore a solution suited to your requirements.</p>
            <p>Connect with our team in Kochi or Mumbai to discuss your business processes, essential features and development needs.</p>
          </div>

          <div role="group" aria-label="Choose an office" className="mt-8 inline-flex rounded-lg bg-[#edeef5] p-1">
            {Object.keys(offices).map((name) => (
              <button key={name} type="button" aria-pressed={city === name} aria-controls="crm-office-details" onClick={() => setCity(name)} className={`cursor-pointer rounded-md px-3 py-1.5 text-[16px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c777e] ${city === name ? "bg-white shadow-sm" : "hover:bg-white/60"}`}>
                {name}
              </button>
            ))}
          </div>
          <div id="crm-office-details" aria-live="polite" aria-atomic="true" className="mt-4 rounded-[20px] bg-[#f2f0e9] p-7 lg:p-9">
            {city === "Kochi" ? <TreePalm aria-hidden="true" className="size-7 text-[#0c777e]" /> : (
              <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-7 text-[#0c777e]">
                <path d="M3 23h26M9 5v24M23 5v24M9 9c4 7 10 7 14 0M3 16l6-7m14 0 6 7M4 16v7m12-9v9m12-7v7" />
              </svg>
            )}
            <h3 className="mt-3 text-[22px] leading-tight font-bold tracking-[-0.02em]">{office.title}</h3>
            <address className="mt-3 font-almarai text-[14px] leading-[1.65] tracking-[-0.02em] not-italic">
              Accolades Integrated Pvt. Ltd.<br />{office.address}
              <a href={`tel:${office.tel}`} className="mt-3 flex w-fit items-center gap-3 hover:text-[#0c777e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c777e]">
                <PhoneCall aria-hidden="true" className="size-4 shrink-0 text-[#0c777e]" />{office.phone}
              </a>
            </address>
          </div>
          <p className="mt-4 text-[18px]">Contact Through Mail</p>
          <a href="mailto:mail@accoladesintegrated.com" className="mt-2 flex w-fit items-center gap-2 break-all font-almarai text-[14px] hover:text-[#0c777e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c777e]">
            <Mail aria-hidden="true" className="size-4 shrink-0 text-[#0c777e]" />mail@accoladesintegrated.com
          </a>
        </div>

        <div>
          <h3 className="text-[20px] leading-tight tracking-[-0.02em] lg:text-[24px]"><span aria-hidden="true" className="text-[#ffdf00]">✦</span> Let’s Discuss Your CRM Requirements</h3>
          <p className="mt-3 font-almarai text-[14px]">Tell us what works and what needs help.</p>
          <form onSubmit={handleSubmit} aria-busy={status.type === "loading"} className="mt-10 font-almarai md:mt-14">
            <fieldset disabled={status.type === "loading"} className="grid min-w-0 gap-x-10 gap-y-8 disabled:opacity-60 sm:grid-cols-2 lg:gap-x-[60px] lg:gap-y-10">
              <legend className="sr-only">CRM consultation details</legend>
              <label htmlFor="crm-name" className="block text-[12px]">Name<span aria-hidden="true">*</span>
                <input id="crm-name" name="name" required maxLength={120} autoComplete="name" className={inputClass} />
              </label>
              <label htmlFor="crm-email" className="block text-[12px]">Business Email<span aria-hidden="true">*</span>
                <input id="crm-email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} />
              </label>
              <label htmlFor="crm-phone" className="block text-[12px]">Phone Number<span aria-hidden="true">*</span>
                <input id="crm-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" pattern={String.raw`[+0-9\(\) .\-]{7,30}`} title="Enter a phone number using digits, spaces, +, brackets or hyphens." className={inputClass} />
              </label>
              <label htmlFor="crm-location" className="block text-[12px]">Location<span aria-hidden="true">*</span>
                <input id="crm-location" name="location" required maxLength={150} autoComplete="address-level2" className={inputClass} />
              </label>
              <label htmlFor="crm-requirement" className="block text-[12px] sm:col-span-2">Requirement
                <textarea id="crm-requirement" name="requirement" rows={4} maxLength={5000} className={`${inputClass} resize-y`} />
              </label>
            </fieldset>
            <div aria-live="polite" aria-atomic="true" className={`mt-4 text-[14px] leading-relaxed ${status.type === "error" ? "text-red-700" : "text-[#007b69]"}`}>{status.message}</div>
            <div className="mt-5 flex justify-end">
              <button type="submit" disabled={status.type === "loading"} className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-lg bg-[#ff6b35] px-4 py-3 text-[13px] font-bold text-white shadow-[0_14px_28px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#e95725] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c777e] disabled:cursor-wait disabled:opacity-60">
                {status.type === "loading" ? "Sending…" : "Request a CRM Consultation"}<ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
