const locations = [
  {
    name: "Kochi",
    description: "Our Kochi presence allows us to work closely with Kerala-based organisations, from emerging startups to established businesses.",
    background: "bg-[#0c747c] text-white",
    descriptionColor: "text-[#b5dadd]",
  },
  {
    name: "Mumbai",
    description: "For businesses looking for a Mobile App Development Company in Mumbai, our Mumbai office provides an additional point of contact for discussing application requirements, business goals, and project coordination.",
    background: "bg-[#efe6fc]",
    descriptionColor: "text-[#42545a]",
  },
  {
    name: "India",
    description: "We also work with organisations across India through structured digital collaboration. Regardless of location, our focus remains on delivering applications aligned with business requirements and user expectations.",
    background: "bg-[#e5f5ec]",
    descriptionColor: "text-[#42545a]",
  },
];

export default function LocationsSection() {
  return (
    <section aria-labelledby="mobile-app-locations-title" className="bg-white font-mont text-[#182326]">
      <div className="mx-auto max-w-[1440px] px-6 py-14 sm:px-[4.2%] lg:py-20">
        <span className="inline-block rounded-full bg-[#e2f0f2] px-3 py-1 text-[10px] font-medium leading-tight text-[#007b89] lg:text-[12px]">locations</span>
        <div data-scroll-reveal className="mt-4 grid items-end gap-6 md:grid-cols-2 md:gap-10">
          <h2 id="mobile-app-locations-title" className="max-w-[700px] text-[clamp(30px,4vw,54px)] leading-[1.08] font-normal tracking-[-0.045em]">
            Mobile App Development Services in <span className="text-[#007b89]">Kochi, Mumbai &amp; Across India</span>
          </h2>
          <p className="max-w-[620px] text-[14px] leading-[1.65] text-[#61757e] lg:text-[16px]">
            As a Mobile App Development Company in Kochi, Accolades Integrated supports businesses seeking mobile solutions for customer engagement, service delivery, and internal operations.
          </p>
        </div>

        <ul className="mt-9 grid list-none gap-3 p-0 md:grid-cols-3 lg:mt-14 lg:gap-4">
          {locations.map((location) => (
            <li data-scroll-reveal key={location.name} className={`rounded-[24px] p-6 lg:p-8 ${location.background}`}>
              <h3 className="text-[clamp(36px,4.2vw,58px)] leading-none font-normal tracking-[-0.05em]">{location.name}</h3>
              <p className={`mt-7 text-[14px] leading-[1.65] lg:mt-14 lg:text-[16px] ${location.descriptionColor}`}>{location.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
