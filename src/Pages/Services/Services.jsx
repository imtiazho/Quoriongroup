
import {
  ArrowRight,
  Bot,
  ShieldCheck,
  Cloud,
  Workflow,
  BrainCircuit,
  Cog,
  LockKeyhole,
  Fingerprint,
  Globe,
  Database,
  Code2,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    id: "ai-automation",
    number: "01",
    label: "INTELLIGENT TECHNOLOGY",
    title: "AI & Automation",
    description:
      "Transform the way your business operates with intelligent automation and AI-powered solutions designed to save time, reduce manual work, and improve productivity.",
    icon: Bot,
    features: [
      "AI-Powered Solutions",
      "Workflow Automation",
      "Intelligent Chatbots",
      "Business Process Optimization",
    ],
    technologies: ["AI Integration", "Automation", "Smart Workflows"],
    gradient: "from-[#00C8FF]/15 to-[#1A6BFF]/5",
  },
  {
    id: "cybersecurity",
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
    gradient: "from-[#1A6BFF]/15 to-[#00C8FF]/5",
  },
  {
    id: "digital-business",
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
    gradient: "from-[#00C8FF]/15 to-[#1A6BFF]/5",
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
    icon: TrendingUpIcon,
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

function TrendingUpIcon(props) {
  return <Globe {...props} />;
}

const ServiceLabel = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-[3px] w-6 rounded-full bg-[#00C8FF]" />
    <span className="text-xs font-semibold tracking-wider text-[#00C8FF]">
      {children}
    </span>
  </div>
);

const Services = () => {
  return (
    <main className="relative w-full overflow-hidden bg-[#030B18] text-[#DDEEFF]">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-20 size-[450px] rounded-full border border-[#00C8FF]/10" />
      <div className="pointer-events-none absolute -right-24 top-36 size-[300px] rounded-full border border-[#1A6BFF]/10" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-6">

        {/* Page Introduction */}
        <section className="pb-14 pt-16 md:pb-20 md:pt-20">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00C8FF]/30 bg-[#00C8FF]/5 px-4 py-2">
              <span className="size-2 rounded-full bg-[#00C8FF]" />
              <span className="text-xs font-semibold tracking-wide text-[#00C8FF]">
                OUR SERVICES
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              Technology That
              <br />
              Moves Your Business{" "}
              <span className="bg-gradient-to-r from-[#00C8FF] to-[#1A6BFF] bg-clip-text text-transparent">
                Forward
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#9BB4CE] sm:text-base">
              From intelligent automation to advanced security and
              digital transformation, we deliver technology solutions
              that help businesses work smarter and grow stronger.
            </p>
          </div>
        </section>

        {/* Services Overview */}
        <section className="pb-20">
          <div className="mb-10">
            <ServiceLabel>WHAT WE DO</ServiceLabel>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Our Core{" "}
              <span className="text-[#00C8FF]">Services</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#9BB4CE]">
              Three areas of expertise. One technology partner.
              Explore how we can help your business move forward.
            </p>
          </div>

          <div className="space-y-7">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="group relative overflow-hidden rounded-2xl border border-[#00C8FF]/20 bg-[#060F20] transition duration-300 hover:border-[#00C8FF]/60 hover:shadow-[0_0_35px_rgba(0,200,255,0.07)]"
                >
                  {/* Card Glow */}
                  <div className={`pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-gradient-to-br ${service.gradient} blur-3xl transition duration-500 group-hover:scale-125`} />

                  <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-10">

                    {/* Left Content */}
                    <div>
                      <div className="mb-7 flex items-center justify-between">
                        <span className="text-sm font-bold tracking-widest text-[#00C8FF]">
                          {service.number}
                        </span>

                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold tracking-wider text-[#9BB4CE]">
                          {service.label}
                        </span>
                      </div>

                      <div className="mb-6 grid size-16 place-items-center rounded-2xl border border-[#00C8FF]/30 bg-[#00C8FF]/10 text-[#00C8FF] transition duration-300 group-hover:shadow-[0_0_25px_rgba(0,200,255,0.15)]">
                        <Icon size={32} strokeWidth={1.7} />
                      </div>

                      <h3 className="text-2xl font-bold sm:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-sm leading-7 text-[#9BB4CE]">
                        {service.description}
                      </p>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {service.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-[#00C8FF]/15 bg-[#00C8FF]/5 px-3 py-1.5 text-xs text-[#9BB4CE]"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>

                      <a
                        href={`/contact?service=${service.id}`}
                        className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#00C8FF] transition hover:gap-5"
                      >
                        Discuss This Service
                        <ArrowRight size={18} />
                      </a>
                    </div>

                    {/* Right Features */}
                    <div className="flex flex-col justify-center rounded-xl border border-white/[0.06] bg-[#030B18]/70 p-6 sm:p-8">
                      <h4 className="mb-6 text-base font-bold">
                        What We Offer
                      </h4>

                      <div className="space-y-5">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3"
                          >
                            <CheckCircle2
                              size={19}
                              className="shrink-0 text-[#00C8FF]"
                            />
                            <span className="text-sm text-[#DDEEFF]">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 h-px bg-gradient-to-r from-[#00C8FF]/40 to-transparent" />

                      <p className="mt-5 text-xs leading-6 text-[#7893AF]">
                        Thoughtfully designed solutions to help
                        your business achieve more with technology.
                      </p>
                    </div>

                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Why Our Services */}
        <section className="border-t border-[#00C8FF]/10 py-16 md:py-20">
          <div className="mb-10 text-center">
            <ServiceLabel>THE QUORION ADVANTAGE</ServiceLabel>

            <h2 className="text-3xl font-bold sm:text-4xl">
              More Than Just{" "}
              <span className="text-[#00C8FF]">Technology</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#9BB4CE]">
              We focus on creating meaningful solutions that
              deliver lasting value to your business.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-[#00C8FF]/20 bg-gradient-to-br from-[#0B1B30]/80 to-[#060F20] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#00C8FF]/60"
                >
                  <div className="mb-5 grid size-12 place-items-center rounded-xl bg-[#00C8FF]/10 text-[#00C8FF] transition group-hover:bg-[#00C8FF]/20">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-base font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#9BB4CE]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Our Approach */}
        <section className="border-t border-[#00C8FF]/10 py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

            <div>
              <ServiceLabel>OUR APPROACH</ServiceLabel>

              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
                From Challenges
                <br />
                To{" "}
                <span className="text-[#00C8FF]">
                  Smart Solutions
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#9BB4CE]">
                We take the time to understand your business,
                identify opportunities, and deliver solutions
                that align with your goals.
              </p>
            </div>

            <div className="space-y-4">
              {[
                ["01", "Understand", "Discover your business needs."],
                ["02", "Strategize", "Build the right technology roadmap."],
                ["03", "Implement", "Turn ideas into working solutions."],
                ["04", "Optimize", "Improve and grow continuously."],
              ].map(([number, title, description]) => (
                <div
                  key={number}
                  className="flex items-center gap-5 rounded-xl border border-white/[0.07] bg-[#060F20] p-5 transition hover:border-[#00C8FF]/40"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#00C8FF]/40 bg-[#00C8FF]/10 text-sm font-bold text-[#00C8FF]">
                    {number}
                  </span>

                  <div>
                    <h3 className="text-sm font-bold">{title}</h3>
                    <p className="mt-1 text-xs text-[#9BB4CE]">
                      {description}
                    </p>
                  </div>

                  <ArrowRight
                    size={17}
                    className="ml-auto shrink-0 text-[#00C8FF]"
                  />
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="pb-16 pt-4 md:pb-24">
          <div className="relative overflow-hidden rounded-2xl border border-[#00C8FF]/40 bg-gradient-to-r from-[#0B1B30] via-[#07172B] to-[#071C3A] px-6 py-10 sm:px-10 md:py-12">

            <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-[#00C8FF]/15" />
            <div className="pointer-events-none absolute -right-10 -top-24 size-64 rounded-full border border-[#1A6BFF]/20" />

            <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2 text-[#00C8FF]">
                  <Sparkles size={17} />
                  <span className="text-xs font-semibold tracking-wider">
                    LET'S BUILD SOMETHING GREAT
                  </span>
                </div>

                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
                  Have a Project in{" "}
                  <span className="text-[#00C8FF]">Mind?</span>
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-6 text-[#9BB4CE]">
                  Let's discuss your goals and find the right
                  technology solutions for your business.
                </p>
              </div>

              <a
                href="/contact"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gradient-to-r from-[#00C8FF] to-[#1A6BFF] px-7 py-3.5 text-sm font-bold text-[#030B18] transition hover:scale-105 hover:shadow-[0_0_25px_rgba(0,200,255,0.3)]"
              >
                Get Consultant
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default Services;
