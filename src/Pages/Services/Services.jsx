import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  ShieldCheck,
  Cloud,
  Workflow,
  Globe,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import "./Services.css";

const services = [
  {
    id: "ai-automation",
    route: "/services/ai-automation",
    number: "01",
    label: "INTELLIGENT TECHNOLOGY",
    title: "AI & Automation",
    description:
      "Transform how your business operates with intelligent automation and AI-powered solutions designed to save time, reduce manual work, and boost productivity.",
    icon: Bot,
    features: [
      "AI-Powered Solutions",
      "Workflow Automation",
      "Intelligent Chatbots",
      "Business Process Optimization",
    ],
    technologies: ["AI Integration", "Automation", "Smart Workflows"],
    gradient: "from-[#00d2ff]/20 via-[#287cff]/10 to-[#9333ea]/15",
  },
  {
    id: "cybersecurity",
    route: "/services/cybersecurity",
    number: "02",
    label: "DIGITAL PROTECTION",
    title: "Cybersecurity",
    description:
      "Protect your digital assets with security-focused solutions that help safeguard sensitive information, strengthen infrastructure, and build lasting trust.",
    icon: ShieldCheck,
    features: [
      "Security Assessment",
      "Threat Detection",
      "Data Protection",
      "Infrastructure Security",
    ],
    technologies: ["Security", "Risk Management", "Protection"],
    gradient: "from-[#287cff]/20 via-[#00d2ff]/10 to-[#9333ea]/15",
  },
  {
    id: "digital-business",
    route: "/contact?service=digital-business",
    number: "03",
    label: "DIGITAL TRANSFORMATION",
    title: "Digital Business Services",
    description:
      "Build a stronger digital presence with modern web technologies and scalable digital solutions that help your business grow and stay competitive.",
    icon: Cloud,
    features: [
      "Web Development",
      "Digital Solutions",
      "API Integration",
      "Database Management",
    ],
    technologies: ["Web Technology", "Integration", "Digital Growth"],
    gradient: "from-[#00d2ff]/20 via-[#3b82f6]/10 to-[#9333ea]/15",
  },
];

const benefits = [
  {
    icon: Workflow,
    title: "Integrated Solutions",
    description:
      "Technology solutions that work together to support your entire business ecosystem.",
  },
  {
    icon: ShieldCheck,
    title: "Built Around Security",
    description:
      "A security-conscious approach to building reliable digital experiences.",
  },
  {
    icon: Globe,
    title: "Scalable Technology",
    description:
      "Flexible solutions designed to evolve as your business needs change.",
  },
  {
    icon: Sparkles,
    title: "Innovation Driven",
    description:
      "Modern technologies and thoughtful strategies that create real business value.",
  },
];

const approachSteps = [
  ["01", "Understand", "Discover your business needs."],
  ["02", "Strategize", "Build the right technology roadmap."],
  ["03", "Implement", "Turn ideas into working solutions."],
  ["04", "Optimize", "Improve and grow continuously."],
];

function Eyebrow({ children, lined = false, className = "" }) {
  if (lined) {
    return (
      <div
        className={`mb-2.5 flex items-center justify-center gap-3 ${className}`}
      >
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#00c8ff]/50" />
        <span className="text-[11px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
          {children}
        </span>
        <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
      </div>
    );
  }

  return (
    <div
      className={`mb-2 flex w-max items-center gap-2.5 text-[11px] leading-[1.3] font-bold tracking-[0.22em] text-[#00d2ff] uppercase ${className}`}
    >
      <span>{children}</span>
    </div>
  );
}

const Services = () => {
  return (
    <main className="services-page relative isolate overflow-hidden pt-[78px] pb-16 text-[#ddeeff] max-[620px]:pt-[74px] md:pb-24">
      {/* Subtle Ambient Rings */}
      <div className="pointer-events-none absolute top-[100px] right-[-180px] h-[420px] w-[420px] rounded-full border border-[#00c8ff]/10" />
      <div className="pointer-events-none absolute top-[160px] right-[-120px] h-[290px] w-[290px] rounded-full border border-[#3b82f6]/10" />

      <div className="relative z-[1] mx-auto w-[min(calc(100%_-_7rem),1160px)] max-[900px]:w-[min(calc(100%_-_3rem),760px)] max-[620px]:w-[calc(100%_-_2rem)] max-[380px]:w-[calc(100%_-_1.5rem)]">
        {/* Hero / Introduction */}
        <section
          className="relative overflow-hidden px-2 pt-12 pb-14 text-center md:pt-16 md:pb-18"
          aria-labelledby="services-hero-title"
        >
          <div className="relative mx-auto max-w-[1060px]">
            <Eyebrow lined data-aos="fade-down" data-aos-duration="700">
              OUR SERVICES
            </Eyebrow>

            <h1
              id="services-hero-title"
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.15] font-bold tracking-[-0.035em] text-[#f1f4fc] max-[620px]:text-[clamp(1.75rem,8vw,2.25rem)]"
            >
              Technology That Moves Your Business{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Forward
              </span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="50"
              className="mx-auto mt-3.5 mb-0 max-w-[660px] text-[0.92rem] leading-[1.65] text-[#b5c4d8] max-[620px]:text-[0.84rem]"
            >
              From intelligent automation to advanced security and digital
              transformation, we deliver technology solutions that help
              businesses work smarter and grow stronger.
            </p>
          </div>
        </section>

        {/* Core Services */}
        <section
          className="relative mt-4"
          id="core-services"
          aria-labelledby="core-services-title"
        >
          <header className="mb-8 text-center">
            <Eyebrow lined data-aos="fade-up" data-aos-duration="700">
              WHAT WE DO
            </Eyebrow>

            <h2
              id="core-services-title"
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.55rem,2.7vw,2.25rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
            >
              Our Core Services
            </h2>

            <p
              data-aos="fade-up"
              data-aos-duration="700"
              className="mx-auto mt-2 mb-0 max-w-[580px] text-[0.88rem] text-[#a9bcd4] max-[620px]:text-[0.8rem]"
            >
              Three areas of expertise. One technology partner. Explore how we
              can help your business move forward.
            </p>
          </header>

          <div className="space-y-6">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay={index * 50}
                  className="group relative overflow-hidden rounded-[18px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.11] via-[#0a1326]/85 to-[#081020]/90 shadow-[0_12px_32px_rgba(0,0,0,0.42)] backdrop-blur-md transition-all duration-300 hover:border-[#00d2ff]/45 hover:shadow-[0_16px_40px_rgba(0,210,255,0.12)]"
                >
                  <div
                    className={`pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-gradient-to-br ${service.gradient} opacity-75 blur-3xl transition-transform duration-500 group-hover:scale-110`}
                  />

                  <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
                    {/* Left Column */}
                    <div>
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <span className="text-[0.8rem] font-bold tracking-[0.18em] text-[#00d2ff]">
                          {service.number}
                        </span>

                        <span className="rounded-full border border-[#00c8ff]/20 bg-[#07192e]/85 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#a9bcd4] uppercase">
                          {service.label}
                        </span>
                      </div>

                      <div className="mb-5 grid h-[52px] w-[52px] place-items-center rounded-full border border-[#00c8ff]/25 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_14px_rgba(0,200,255,0.16)] transition-transform duration-250 group-hover:scale-105">
                        <Icon size={24} strokeWidth={2.1} />
                      </div>

                      <h3 className="m-0 text-[clamp(1.35rem,2.2vw,1.8rem)] leading-[1.2] font-bold tracking-[-0.025em] text-[#f1f4fc]">
                        {service.title}
                      </h3>

                      <p className="mt-3 mb-0 max-w-[540px] text-[0.88rem] leading-[1.65] text-[#b5c4d8] max-[620px]:text-[0.82rem]">
                        {service.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {service.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-[#00c8ff]/20 bg-[#07192e]/80 px-3 py-1 text-[0.73rem] font-medium text-[#9fb1c8]"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      <Link
                        to={service.route}
                        className="group/link mt-6 inline-flex items-center gap-2 text-[0.84rem] font-semibold text-[#00d2ff] no-underline transition-colors hover:text-[#66e3ff]"
                      >
                        <span>Explore {service.title}</span>
                        <ArrowRight
                          size={16}
                          strokeWidth={2.2}
                          className="transition-transform duration-200 group-hover/link:translate-x-1"
                        />
                      </Link>
                    </div>

                    {/* Right Column: Capabilities */}
                    <div className="flex flex-col justify-between rounded-[14px] border border-[#00c8ff]/15 bg-[#050d1c]/80 p-5 sm:p-6">
                      <div>
                        <h4 className="mt-0 mb-4 text-[0.92rem] font-semibold tracking-[-0.01em] text-[#f1f4fc]">
                          What We Offer
                        </h4>

                        <ul className="m-0 list-none space-y-3 p-0">
                          {service.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-3 text-[0.83rem] text-[#ddeeff]"
                            >
                              <CheckCircle2
                                size={17}
                                strokeWidth={2.1}
                                className="shrink-0 text-[#00d2ff]"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="mt-6 h-px bg-gradient-to-r from-[#00c8ff]/35 via-[#3b82f6]/20 to-transparent" />
                        <p className="mt-3.5 mb-0 text-[0.75rem] leading-[1.55] text-[#9fb1c8]">
                          Thoughtfully designed solutions to help your business
                          achieve more with technology.
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* The Quorion Advantage */}
        <section
          className="relative mt-16 max-[620px]:mt-12"
          aria-labelledby="why-services-title"
        >
          <header className="mb-8 text-center">
            <Eyebrow lined data-aos="fade-up" data-aos-duration="700">
              THE QUORION ADVANTAGE
            </Eyebrow>

            <h2
              id="why-services-title"
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.55rem,2.7vw,2.25rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
            >
              More Than Just Technology
            </h2>

            <p
              data-aos="fade-up"
              data-aos-duration="700"
              className="mx-auto mt-2 mb-0 max-w-[580px] text-[0.88rem] text-[#a9bcd4] max-[620px]:text-[0.8rem]"
            >
              We focus on creating meaningful solutions that deliver lasting
              value to your business.
            </p>
          </header>

          <div className="mx-auto grid max-w-[1060px] grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1 max-[620px]:gap-3.5">
            {benefits.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={index * 50}
                className="group rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.11] via-[#0a1326]/85 to-[#081020]/90 p-5 text-center shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 hover:shadow-[0_14px_36px_rgba(0,210,255,0.14)]"
              >
                <div className="mx-auto mb-4 grid h-[48px] w-[48px] place-items-center rounded-full border border-[#00c8ff]/20 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_14px_rgba(0,200,255,0.16)] transition-transform duration-250 group-hover:scale-105">
                  <Icon size={22} strokeWidth={2.2} />
                </div>

                <h3 className="m-0 text-[0.92rem] font-semibold leading-[1.3] text-[#f1f4fc]">
                  {title}
                </h3>

                <p className="mt-2 mb-0 text-[0.78rem] leading-[1.5] text-[#9fb1c8]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Our Approach */}
        <section
          className="relative mt-16 border-t border-[#00c8ff]/15 pt-14 max-[900px]:mt-12 max-[900px]:pt-10"
          aria-labelledby="services-approach-title"
        >
          <div className="grid grid-cols-[0.9fr_1.1fr] items-center gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-8">
            <div data-aos="fade-right" data-aos-duration="700">
              <Eyebrow>OUR APPROACH</Eyebrow>

              <h2
                id="services-approach-title"
                className="mt-2 mb-3.5 text-[clamp(1.55rem,2.7vw,2.2rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
              >
                From Challenges To{" "}
                <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                  Smart Solutions
                </span>
              </h2>

              <p className="m-0 max-w-[460px] text-[0.88rem] leading-[1.65] text-[#b5c4d8] max-[620px]:text-[0.82rem]">
                We take the time to understand your business, identify
                opportunities, and deliver solutions that align with your goals.
              </p>
            </div>

            <div className="space-y-3.5">
              {approachSteps.map(([number, title, description], index) => (
                <article
                  key={number}
                  data-aos="fade-left"
                  data-aos-duration="650"
                  data-aos-delay={index * 50}
                  className="group flex items-center gap-4 rounded-[14px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.1] via-[#0a1326]/85 to-[#081020]/90 px-4 py-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45"
                >
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/25 bg-[#07192e]/90 text-[0.78rem] font-bold text-[#00d2ff] shadow-[inset_0_0_12px_rgba(0,200,255,0.14)]">
                    {number}
                  </span>

                  <div className="min-w-0">
                    <h3 className="m-0 text-[0.9rem] font-semibold text-[#f1f4fc]">
                      {title}
                    </h3>
                    <p className="mt-0.5 mb-0 text-[0.76rem] text-[#9fb1c8]">
                      {description}
                    </p>
                  </div>

                  <span className="ml-auto grid h-[32px] w-[32px] shrink-0 place-items-center rounded-full border border-[#00b4ff]/40 bg-[#091c34]/80 text-[#00d2ff] transition-colors group-hover:border-[#00e5ff] group-hover:bg-[#00d2ff]/15">
                    <ArrowRight
                      size={15}
                      strokeWidth={2.2}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section
          className="mt-16 max-[620px]:mt-12"
          aria-label="Call to action"
        >
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="group relative overflow-hidden rounded-[18px] border border-[#00c8ff]/25 bg-gradient-to-r from-[#00c8ff]/[0.14] via-[#0a1428]/90 to-[#081022]/95 px-6 py-9 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-9 md:py-10"
          >
            <div className="pointer-events-none absolute -top-24 -right-20 h-64 w-64 rounded-full border border-[#00c8ff]/15 transition-transform duration-500 group-hover:scale-105" />

            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <div className="mb-2 flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#00d2ff] uppercase">
                  <Sparkles size={15} strokeWidth={2.2} />
                  <span>LET&apos;S BUILD SOMETHING GREAT</span>
                </div>

                <h2 className="m-0 text-[clamp(1.45rem,2.5vw,2.05rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc]">
                  Have a Project in{" "}
                  <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                    Mind?
                  </span>
                </h2>

                <p className="mt-2 mb-0 max-w-[520px] text-[0.86rem] leading-[1.55] text-[#a9bcd4]">
                  Let&apos;s discuss your goals and find the right technology
                  solutions for your business.
                </p>
              </div>

              <a
                target="_blank"
                href="https://calendly.com/quoriongroup-info/30min"
                className="group/btn inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(105deg,#00d9ef,#287cff_65%,#8250ff)] px-6 py-3 text-[0.84rem] font-semibold tracking-[0.01em] text-[#050b16] no-underline shadow-[0_6px_24px_rgba(0,210,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(40,124,255,0.45)] hover:brightness-110"
              >
                <span>Get Consultation</span>
                <ArrowRight
                  size={17}
                  strokeWidth={2.4}
                  className="transition-transform duration-200 group-hover/btn:translate-x-1"
                />
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Services;
