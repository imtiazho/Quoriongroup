
import {
  ArrowRight,
  Bot,
  Layers3,
  ShieldCheck,
  TrendingUp,
  Target,
  Eye,
  Code2,
  Workflow,
  Sparkles,
} from "lucide-react";

const advantages = [
  {
    icon: Bot,
    title: "Tailored Solutions",
    description:
      "Solutions designed around your unique business goals.",
  },
  {
    icon: Layers3,
    title: "End-to-End Expertise",
    description:
      "From strategy to implementation, everything under one roof.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Approach",
    description:
      "Your data and trust are always our top priority.",
  },
  {
    icon: TrendingUp,
    title: "Future-Ready Technology",
    description:
      "Scalable solutions for a growing tomorrow.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description: "Your Goals",
  },
  {
    number: "02",
    title: "Plan",
    description: "Strategic Solutions",
  },
  {
    number: "03",
    title: "Develop",
    description: "With Excellence",
  },
  {
    number: "04",
    title: "Support",
    description: "For Long-Term Growth",
  },
];

const expertise = [
  {
    icon: Bot,
    title: "AI & Automation",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
  },
  {
    icon: Code2,
    title: "Digital Business Services",
  },
];

const SectionLabel = ({ children }) => (
  <div className="mb-4 flex items-center gap-3">
    <span className="h-[3px] w-6 rounded-full bg-[#00C8FF]" />
    <span className="text-sm font-semibold text-[#00C8FF]">
      {children}
    </span>
  </div>
);

const About = () => {
  return (
    <main className="relative w-full overflow-hidden bg-[#030B18] text-[#DDEEFF]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute right-[-180px] top-[100px] h-[400px] w-[400px] rounded-full border border-[#00C8FF]/10" />
      <div className="pointer-events-none absolute right-[-120px] top-[160px] h-[280px] w-[280px] rounded-full border border-[#1A6BFF]/10" />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-6">

        {/* Introduction */}
        <section className="pb-16 pt-16 md:pb-20 md:pt-20">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00C8FF]/30 bg-[#00C8FF]/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#00C8FF]" />
              <span className="text-xs font-semibold tracking-wide text-[#00C8FF]">
                ABOUT QUORION
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
              Building a Smarter
              <br />
              Digital Future{" "}
              <span className="bg-gradient-to-r from-[#00C8FF] to-[#1A6BFF] bg-clip-text text-transparent">
                Together
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#9BB4CE] sm:text-base">
              Quorion Tech is a forward-thinking technology company,
              dedicated to delivering innovative digital solutions
              that empower businesses to grow, adapt, and thrive
              in the digital age.
            </p>
          </div>
        </section>

        {/* Who We Are + Mission & Vision */}
        <section className="grid grid-cols-1 items-center gap-10 pb-20 lg:grid-cols-2 lg:gap-12">

          {/* Who We Are */}
          <div>
            <SectionLabel>WHO WE ARE</SectionLabel>

            <h2 className="max-w-md text-3xl font-bold leading-tight sm:text-4xl">
              A Technology Partner
              <br />
              for Your{" "}
              <span className="text-[#00C8FF]">Growth</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#9BB4CE] sm:text-base">
              We're a team of passionate developers, designers,
              and problem-solvers, committed to turning complex
              challenges into simple, scalable, and impactful
              solutions.
            </p>

            <p className="mt-4 max-w-lg text-sm leading-7 text-[#9BB4CE] sm:text-base">
              At Quorion, we believe technology should create
              meaningful opportunities and help businesses
              move forward with confidence.
            </p>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            <div className="group rounded-2xl border border-[#00C8FF]/30 bg-gradient-to-br from-[#0B1B30] to-[#060F20] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#00C8FF]/70 hover:shadow-[0_0_30px_rgba(0,200,255,0.08)]">
              <div className="mb-5 grid size-14 place-items-center rounded-full border border-[#00C8FF]/40 bg-[#00C8FF]/10 text-[#00C8FF] transition group-hover:bg-[#00C8FF]/20">
                <Target size={27} />
              </div>

              <h3 className="text-xl font-bold">Our Mission</h3>

              <p className="mt-3 text-sm leading-6 text-[#9BB4CE]">
                To empower businesses with intelligent, secure,
                and scalable technology solutions.
              </p>
            </div>

            <div className="group rounded-2xl border border-[#00C8FF]/30 bg-gradient-to-br from-[#0B1B30] to-[#060F20] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#00C8FF]/70 hover:shadow-[0_0_30px_rgba(0,200,255,0.08)]">
              <div className="mb-5 grid size-14 place-items-center rounded-full border border-[#00C8FF]/40 bg-[#00C8FF]/10 text-[#00C8FF] transition group-hover:bg-[#00C8FF]/20">
                <Eye size={27} />
              </div>

              <h3 className="text-xl font-bold">Our Vision</h3>

              <p className="mt-3 text-sm leading-6 text-[#9BB4CE]">
                To be a global leader in next-generation
                technology and digital transformation.
              </p>
            </div>

          </div>
        </section>

        {/* Why Choose Quorion */}
        <section className="pb-20">
          <div className="mb-10">
            <SectionLabel>THE QUORION ADVANTAGE</SectionLabel>

            <div className="text-center">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Why Choose{" "}
                <span className="text-[#00C8FF]">Quorion?</span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#9BB4CE] sm:text-base">
                More than a technology provider, we're your
                strategic partner for long-term success.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-[#00C8FF]/25 bg-gradient-to-br from-[#0B1B30]/80 to-[#060F20] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-[#00C8FF]/70 hover:shadow-[0_0_25px_rgba(0,200,255,0.08)]"
                >
                  <div className="mx-auto mb-5 grid size-14 place-items-center rounded-xl bg-[#00C8FF]/10 text-[#00C8FF] transition duration-300 group-hover:bg-[#00C8FF]/20 group-hover:shadow-[0_0_20px_rgba(0,200,255,0.15)]">
                    <Icon size={29} strokeWidth={2} />
                  </div>

                  <h3 className="text-base font-bold text-[#DDEEFF]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#9BB4CE]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Expertise & Approach */}
        <section className="grid grid-cols-1 gap-12 border-t border-[#00C8FF]/10 py-16 lg:grid-cols-2 lg:gap-16">

          {/* Expertise */}
          <div>
            <SectionLabel>OUR EXPERTISE</SectionLabel>

            <h2 className="max-w-md text-3xl font-bold leading-tight sm:text-4xl">
              Your Complete
              <br />
              <span className="text-[#00C8FF]">
                Technology Partner
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#9BB4CE] sm:text-base">
              From AI solutions to cybersecurity and beyond,
              we bring deep expertise across cutting-edge
              technologies to help you stay ahead in a
              rapidly evolving digital landscape.
            </p>

            <div className="mt-7 space-y-4">
              {expertise.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl border border-white/5 bg-[#0B1B30]/50 p-4 transition hover:border-[#00C8FF]/30"
                  >
                    <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#00C8FF]/10 text-[#00C8FF]">
                      <Icon size={23} />
                    </div>

                    <span className="text-sm font-semibold text-[#DDEEFF]">
                      {item.title}
                    </span>

                    <ArrowRight
                      size={17}
                      className="ml-auto text-[#00C8FF]"
                    />
                  </div>
                );
              })}
            </div>

            <a
              href="/services"
              className="mt-7 inline-flex items-center gap-3 rounded-full border border-[#00C8FF] px-6 py-3 text-sm font-semibold text-[#00C8FF] transition hover:bg-[#00C8FF] hover:text-[#030B18]"
            >
              Explore Our Services
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Our Approach */}
          <div className="border-l-0 border-[#00C8FF]/20 lg:border-l lg:pl-10">
            <SectionLabel>OUR APPROACH</SectionLabel>

            <h2 className="text-3xl font-bold sm:text-4xl">
              How We Work
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#9BB4CE] sm:text-base">
              A simple, transparent, and collaborative process
              to deliver exceptional results.
            </p>

            <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {processSteps.map((step, index) => (
                <div
                  key={step.number}
                  className="relative text-center"
                >
                  <div className="mx-auto mb-5 grid size-12 place-items-center rounded-full border border-[#00C8FF]/50 bg-[#00C8FF]/10 text-sm font-bold text-[#00C8FF] shadow-[0_0_15px_rgba(0,200,255,0.08)]">
                    {step.number}
                  </div>

                  <h3 className="text-sm font-bold text-[#DDEEFF]">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-5 text-[#9BB4CE]">
                    {step.description}
                  </p>

                  {index !== processSteps.length - 1 && (
                    <ArrowRight
                      size={17}
                      className="absolute -right-3 top-4 hidden text-[#00C8FF]/70 xl:block"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-16 pt-4 md:pb-24">
          <div className="group relative overflow-hidden rounded-2xl border border-[#00C8FF]/50 bg-gradient-to-r from-[#0B1B30] via-[#06172C] to-[#071C3A] px-6 py-10 shadow-[0_0_30px_rgba(0,200,255,0.05)] sm:px-10 md:py-12">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-20 -top-32 size-80 rounded-full border border-[#00C8FF]/15 transition duration-700 group-hover:scale-110" />
            <div className="pointer-events-none absolute -right-10 -top-24 size-64 rounded-full border border-[#1A6BFF]/20" />

            <div className="relative flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">

              <div>
                <div className="mb-3 flex items-center gap-2 text-[#00C8FF]">
                  <Sparkles size={17} />
                  <span className="text-xs font-semibold tracking-wider">
                    LET'S WORK TOGETHER
                  </span>
                </div>

                <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
                  Let's Build Something{" "}
                  <span className="text-[#00C8FF]">
                    Better Together
                  </span>
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#9BB4CE]">
                  Ready to turn your ideas into reality?
                  Get in touch with our team today.
                </p>
              </div>

              <a
                href="/contact"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gradient-to-r from-[#00C8FF] to-[#1A6BFF] px-7 py-3.5 text-sm font-bold text-[#030B18] transition duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,200,255,0.3)]"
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

export default About;
