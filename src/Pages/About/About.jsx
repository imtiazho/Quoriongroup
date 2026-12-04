import { Link } from "react-router";
import {
  ArrowRight,
  Bot,
  Layers3,
  ShieldCheck,
  TrendingUp,
  Target,
  Eye,
  Code2,
  Sparkles,
} from "lucide-react";
import './About.css';

const advantages = [
  {
    icon: Bot,
    title: "Tailored Solutions",
    description: "Solutions designed around your unique business goals.",
  },
  {
    icon: Layers3,
    title: "End-to-End Expertise",
    description: "From strategy to implementation, everything under one roof.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Approach",
    description: "Your data and trust are always our top priority.",
  },
  {
    icon: TrendingUp,
    title: "Future-Ready Technology",
    description: "Scalable solutions for a growing tomorrow.",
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
    href: "/ai-automation",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    href: "/cybersecurity",
  },
  {
    icon: Code2,
    title: "Digital Business Services",
    href: "/digital-business-services",
  },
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

const About = () => {
  return (
    <main className="about-page relative isolate overflow-hidden pt-[78px] pb-16 text-[#ddeeff] max-[620px]:pt-[74px] md:pb-24">
      {/* Subtle Ambient Background Rings */}
      <div className="pointer-events-none absolute top-[110px] right-[-180px] h-[400px] w-[400px] rounded-full border border-[#00c8ff]/10" />
      <div className="pointer-events-none absolute top-[170px] right-[-120px] h-[280px] w-[280px] rounded-full border border-[#3b82f6]/10" />

      <div className="relative z-[1] mx-auto w-[min(calc(100%_-_7rem),1160px)] max-[900px]:w-[min(calc(100%_-_3rem),760px)] max-[620px]:w-[calc(100%_-_2rem)] max-[380px]:w-[calc(100%_-_1.5rem)]">
        {/* Hero / Introduction */}
        <section
          className="relative overflow-hidden px-2 pt-12 pb-14 text-center md:pt-16 md:pb-18"
          aria-labelledby="about-hero-title"
        >
          <div className="relative mx-auto max-w-[1060px]">
            <Eyebrow lined data-aos="fade-down" data-aos-duration="700">
              ABOUT QUORION
            </Eyebrow>

            <h1
              id="about-hero-title"
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.15] font-bold tracking-[-0.035em] text-[#f1f4fc] max-[620px]:text-[clamp(1.75rem,8vw,2.25rem)]"
            >
              Building a Smarter Digital Future{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Together
              </span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="50"
              className="mx-auto mt-3.5 mb-0 max-w-[660px] text-[0.92rem] leading-[1.65] text-[#b5c4d8] max-[620px]:text-[0.84rem]"
            >
              Quorion Tech LLC is a forward-thinking technology company dedicated to
              delivering innovative digital solutions that empower businesses to
              grow, adapt, and thrive in the digital age.
            </p>
          </div>
        </section>

        {/* Who We Are + Mission & Vision */}
        <section
          className="mt-4 grid grid-cols-[0.95fr_1.05fr] items-center gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-8"
          aria-labelledby="who-we-are-title"
        >
          <div data-aos="fade-right" data-aos-duration="700">
            <Eyebrow>WHO WE ARE</Eyebrow>

            <h2
              id="who-we-are-title"
              className="mt-2 mb-4 text-[clamp(1.6rem,2.9vw,2.35rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.5rem]"
            >
              A Technology Partner for Your{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Growth
              </span>
            </h2>

            <p className="m-0 max-w-[490px] text-[0.9rem] leading-[1.65] text-[#b5c4d8] max-[620px]:text-[0.84rem]">
              We are a team of passionate developers, designers, and
              problem-solvers committed to turning complex challenges into
              simple, scalable, and impactful solutions.
            </p>

            <p className="mt-3.5 mb-0 max-w-[490px] text-[0.9rem] leading-[1.65] text-[#9fb0c7] max-[620px]:text-[0.84rem]">
              At Quorion, we believe technology should create meaningful
              opportunities and help businesses move forward with confidence.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-[620px]:grid-cols-1">
            <article
              data-aos="zoom-in-up"
              data-aos-duration="700"
              className="group rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.11] via-[#0a1326]/85 to-[#081020]/90 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 hover:shadow-[0_14px_36px_rgba(0,210,255,0.14)]"
            >
              <div className="mb-4 grid h-[48px] w-[48px] place-items-center rounded-full border border-[#00c8ff]/20 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_14px_rgba(0,200,255,0.16)] transition-transform duration-250 group-hover:scale-105">
                <Target size={22} strokeWidth={2.2} />
              </div>

              <h3 className="m-0 text-[0.98rem] font-semibold leading-[1.3] text-[#f1f4fc]">
                Our Mission
              </h3>

              <p className="mt-2 mb-0 text-[0.8rem] leading-[1.55] text-[#9fb1c8]">
                To empower businesses with intelligent, secure, and scalable
                technology solutions.
              </p>
            </article>

            <article
              data-aos="zoom-in-up"
              data-aos-duration="700"
              data-aos-delay="50"
              className="group rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.11] via-[#0a1326]/85 to-[#081020]/90 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 hover:shadow-[0_14px_36px_rgba(0,210,255,0.14)]"
            >
              <div className="mb-4 grid h-[48px] w-[48px] place-items-center rounded-full border border-[#00c8ff]/20 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_14px_rgba(0,200,255,0.16)] transition-transform duration-250 group-hover:scale-105">
                <Eye size={22} strokeWidth={2.2} />
              </div>

              <h3 className="m-0 text-[0.98rem] font-semibold leading-[1.3] text-[#f1f4fc]">
                Our Vision
              </h3>

              <p className="mt-2 mb-0 text-[0.8rem] leading-[1.55] text-[#9fb1c8]">
                To be a global leader in next-generation technology and digital
                transformation.
              </p>
            </article>
          </div>
        </section>

        {/* Why Choose Quorion */}
        <section
          className="relative mt-16 max-[620px]:mt-12"
          aria-labelledby="why-quorion-title"
        >
          <header className="mb-8 text-center">
            <Eyebrow lined data-aos="fade-up" data-aos-duration="700">
              THE QUORION ADVANTAGE
            </Eyebrow>

            <h2
              id="why-quorion-title"
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.55rem,2.7vw,2.25rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
            >
              Why Choose Quorion?
            </h2>

            <p
              data-aos="fade-up"
              data-aos-duration="700"
              className="mx-auto mt-2 mb-0 max-w-[600px] text-[0.88rem] text-[#a9bcd4] max-[620px]:text-[0.8rem]"
            >
              More than a technology provider, we are your strategic partner for
              long-term success.
            </p>
          </header>

          <div className="mx-auto grid max-w-[1060px] grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[620px]:grid-cols-1 max-[620px]:gap-3.5">
            {advantages.map(({ icon: Icon, title, description }, index) => (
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

        {/* Expertise & How We Work */}
        <section
          className=" relative mt-16 grid grid-cols-2 gap-12 border-t border-[#00c8ff]/15 pt-14 max-[900px]:grid-cols-1 max-[900px]:gap-10 max-[620px]:mt-12 max-[620px]:pt-10"
          aria-labelledby="expertise-approach-title"
        >
          {/* Expertise */}
          <div data-aos="fade-right" data-aos-duration="700">
            <Eyebrow>OUR EXPERTISE</Eyebrow>

            <h2
              id="expertise-approach-title"
              className="mt-2 mb-3.5 text-[clamp(1.55rem,2.7vw,2.2rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
            >
              Your Complete{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Technology Partner
              </span>
            </h2>

            <p className="mb-6 max-w-[460px] text-[0.88rem] leading-[1.65] text-[#b5c4d8] max-[620px]:text-[0.82rem]">
              From AI solutions to cybersecurity and beyond, we bring deep
              expertise across modern technologies to help you stay ahead in a
              fast-moving digital landscape.
            </p>

            <div className="space-y-3">
              {expertise.map(({ icon: Icon, title, href }) => (
                <Link
                  key={title}
                  to={href}
                  className="group flex items-center gap-3.5 rounded-[14px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.1] via-[#0a1326]/85 to-[#081020]/90 px-4 py-3.5 text-[#f1f4fc] no-underline shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45"
                >
                  <span className="grid h-[40px] w-[40px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/20 bg-[#07192e]/90 text-[#00d2ff]">
                    <Icon size={19} strokeWidth={2.2} />
                  </span>

                  <span className="text-[0.88rem] font-semibold text-[#f1f4fc]">
                    {title}
                  </span>

                  <span className="ml-auto grid h-[32px] w-[32px] shrink-0 place-items-center rounded-full border border-[#00b4ff]/40 bg-[#091c34]/80 text-[#00d2ff] transition-colors group-hover:border-[#00e5ff] group-hover:bg-[#00d2ff]/15">
                    <ArrowRight
                      size={15}
                      strokeWidth={2.2}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>

            <Link
              to="/services"
              className="group mt-6 inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(105deg,#00d9ef,#287cff_65%,#8250ff)] px-6 py-2.5 text-[0.84rem] font-semibold tracking-[0.01em] text-[#050b16] no-underline shadow-[0_6px_24px_rgba(0,210,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(40,124,255,0.45)] hover:brightness-110"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                size={17}
                strokeWidth={2.4}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* How We Work */}
          <div
            className="border-l-0 border-[#00c8ff]/15 lg:border-l lg:pl-10"
            data-aos="fade-left"
            data-aos-duration="700"
          >
            <Eyebrow>OUR PROCESS</Eyebrow>

            <h2 className="mt-2 mb-2 text-[clamp(1.55rem,2.7vw,2.2rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]">
              How We Work
            </h2>

            <p className="mt-0 mb-8 max-w-[440px] text-[0.88rem] leading-[1.6] text-[#a9bcd4] max-[620px]:text-[0.82rem]">
              A clear, collaborative workflow built to deliver reliable and
              scalable outcomes.
            </p>

            <div className="grid grid-cols-2 gap-4 max-[420px]:grid-cols-1">
              {processSteps.map(({ number, title, description }) => (
                <article
                  key={number}
                  className="group rounded-[14px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.1] via-[#0a1326]/85 to-[#081020]/90 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45"
                >
                  <div className="mb-3 grid h-[38px] w-[38px] place-items-center rounded-full border border-[#00c8ff]/25 bg-[#07192e]/90 text-[0.78rem] font-bold text-[#00d2ff] shadow-[inset_0_0_12px_rgba(0,200,255,0.14)]">
                    {number}
                  </div>

                  <h3 className="m-0 text-[0.9rem] font-semibold text-[#f1f4fc]">
                    {title}
                  </h3>

                  <p className="mt-1 mb-0 text-[0.76rem] text-[#9fb1c8]">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-16 max-[620px]:mt-12" aria-label="Call to action">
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
                  <span>LET&apos;S WORK TOGETHER</span>
                </div>

                <h2 className="m-0 text-[clamp(1.45rem,2.5vw,2.05rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc]">
                  Let&apos;s Build Something{" "}
                  <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                    Better Together
                  </span>
                </h2>

                <p className="mt-2 mb-0 text-[0.86rem] leading-[1.55] text-[#a9bcd4]">
                  Ready to turn your ideas into reality? Get in touch with our
                  team today.
                </p>
              </div>

              <a
                href="https://calendly.com/quoriongroup-info/30min"
                target="_blank"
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

export default About;