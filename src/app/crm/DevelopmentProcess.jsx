const steps = [
  {
    title: "Discovery and Requirements Analysis",
    description:
      "We study your business processes, existing software, customer interactions and user requirements to identify essential CRM features, integrations and project priorities.",
    numberClass: "text-[#ff4655]",
  },
  {
    title: "CRM Design and Planning",
    description:
      "We plan the CRM structure, workflows, dashboards and user interfaces. The design considers data management, access permissions and integration requirements.",
    numberClass: "text-[#8eafff]",
  },
  {
    title: "Development and Testing",
    description:
      "Our team develops the approved CRM modules and integrations. We test key functions, workflows and system behaviour before deployment.",
    numberClass: "text-[#ff946a]",
  },
  {
    title: "Deployment and Continuous Improvement",
    description:
      "We prepare the CRM for deployment and address agreed migration and handover requirements. Further improvements and support follow the project scope.",
    numberClass: "text-[#00aa87]",
  },
];

export default function DevelopmentProcess() {
  return (
    <section
      aria-labelledby="crm-process-title"
      className="relative isolate overflow-hidden bg-[#edeef5] bg-[radial-gradient(#d7d9e0_1px,transparent_1px)] bg-size-[20px_20px] text-black [font-family:Helvetica_Neue,Helvetica,Arial,sans-serif]"
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1100 605"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full sm:block"
        fill="none"
      >
        <path
          d="M -60 550 C 145 400 290 320 410 425 S 600 655 780 620 S 1040 520 1160 450"
          stroke="#0c777e"
          strokeWidth="56"
        />
        <path
          d="M -60 550 C 145 400 290 320 410 425 S 600 655 780 620 S 1040 520 1160 450"
          stroke="white"
          strokeWidth="1"
          strokeDasharray="8 8"
          className="motion-reduce:hidden"
        >
          <animate
            attributeName="stroke-dashoffset"
            from="0"
            to="-32"
            dur="1.2s"
            repeatCount="indefinite"
          />
        </path>
        <path
          d="M -60 550 C 145 400 290 320 410 425 S 600 655 780 620 S 1040 520 1160 450"
          stroke="white"
          strokeWidth="1"
          strokeDasharray="8 8"
          className="hidden motion-reduce:block"
        />
      </svg>

      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-[8%] lg:pt-[84px] lg:pb-[104px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <h2 id="crm-process-title" className="max-w-[740px] text-[clamp(30px,3.34vw,48px)] leading-none font-normal tracking-[-0.02em]">
            Our Custom <span className="bg-[linear-gradient(90deg,#91b4f4_0%,#76d2c0_32%,#fe9966_62%,#f392df_88%,#face55_100%)] bg-clip-text text-transparent">CRM</span> Software Development Process
          </h2>
          <p className="max-w-[520px] font-almarai text-[14px] leading-[1.65] tracking-[-0.02em] text-[#484848] lg:w-[34%] lg:shrink-0 lg:pt-1 lg:text-[16px]">
            Our CRM development process focuses on understanding your requirements, building the right features and preparing the system for practical business use.
          </p>
        </div>

        <ol className="relative mt-10 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:mt-[104px] lg:grid-cols-4 lg:gap-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="group rounded-[22px] border border-white/40 bg-white/60 px-7 py-8 text-black backdrop-blur-[12px] transition-colors duration-300 hover:border-[#00aa87] hover:bg-[#00aa87] hover:text-white motion-reduce:transition-none lg:min-h-[405px] lg:px-[clamp(24px,2.7vw,40px)] lg:py-10"
            >
              <span aria-hidden="true" className={`block text-[38px] leading-none font-normal transition-colors duration-300 group-hover:text-white motion-reduce:transition-none lg:text-[48px] ${step.numberClass}`}>
                {index + 1}.
              </span>
              <h3 className="mt-4 font-almarai text-[20px] leading-[1.1] font-bold tracking-[-0.03em] lg:text-[clamp(20px,1.67vw,24px)]">
                {step.title}
              </h3>
              <p className="mt-3 font-almarai text-[14px] leading-[1.65] tracking-[-0.02em] lg:text-[16px]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
