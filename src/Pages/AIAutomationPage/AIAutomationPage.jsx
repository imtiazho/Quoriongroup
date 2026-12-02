import {
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  Clock3,
  Code2,
  Cpu,
  GraduationCap,
  HeartPulse,
  Landmark,
  MessageCircle,
  Rocket,
  Settings,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { FaHome } from "react-icons/fa";

import { Link } from "react-router";
import aiIllustration from "../../assets/images/outAISol.png";
import healthcareImage from "../../assets/images/health-care.jpg";
import financeImage from "../../assets/images/finance.jpg";
import ecommerceImage from "../../assets/images/e-com.jpg";
import educationImage from "../../assets/images/edu.jpg";
import "./AIAutomationPage.css";

const benefits = [
  {
    title: "Boost Productivity",
    detail: "Automate the repetitive tasks",
    Icon: Zap,
  },
  {
    title: "Make Smarter Decisions",
    detail: "with AI-driven insights",
    Icon: TrendingUp,
  },
  {
    title: "Save Time & Resources",
    detail: "with intelligent automation",
    Icon: Clock3,
  },
  {
    title: "Scale Effortlessly",
    detail: "as your business grows",
    Icon: BarChart3,
  },
];
const services = [
  {
    title: "Custom AI Solutions",
    detail: "Tailored AI models and solutions for your unique business needs.",
    Icon: Cpu,
  },
  {
    title: "Workflow Automations",
    detail: "Automate processes and eliminate manual work.",
    Icon: Settings,
  },
  {
    title: "AI-Powered Products",
    detail: "Build intelligent products with cutting-edge AI technology.",
    Icon: Bot,
  },
  {
    title: "Data Intelligence",
    detail: "Turn your data into actionable insights with AI.",
    Icon: BarChart3,
  },
];
const industries = [
  {
    title: "Healthcare",
    detail: "Smarter patient care",
    Icon: HeartPulse,
    image: healthcareImage,
  },
  {
    title: "Finance",
    detail: "Better risk management",
    Icon: Landmark,
    image: financeImage,
  },
  {
    title: "E-commerce",
    detail: "Personalized experiences",
    Icon: ShoppingCart,
    image: ecommerceImage,
  },
  {
    title: "Education",
    detail: "Adaptive learning systems",
    Icon: GraduationCap,
    image: educationImage,
  },
];
const steps = [
  {
    number: "01",
    title: "Consult & Plan",
    detail: "Share your goals, and we'll plan the best strategy.",
    Icon: MessageCircle,
  },
  {
    number: "02",
    title: "Develop & Integrate",
    detail: "We build and integrate powerful AI solutions.",
    Icon: Code2,
  },
  {
    number: "03",
    title: "Test & Optimize",
    detail: "Ensure performance, security and accuracy.",
    Icon: Rocket,
  },
  {
    number: "04",
    title: "Launch & Grow",
    detail: "Scale your solution with ongoing support.",
    Icon: CheckCircle2,
  },
];

function Eyebrow({ children, lined = false, className = "" }) {
  return (
    <div
      className={`flex items-center gap-[.75rem] text-[.72rem] leading-[1.3] font-bold tracking-[.15em] text-[var(--color-accent-cyan)] ${lined ? "ai-page__eyebrow--lined mb-[.55rem] w-full justify-center" : "mb-[.45rem] w-max"} ${className}`}
    >
      <span>{children}</span>
    </div>
  );
}

export default function AIAutomationPage() {
  return (
    <main className="ai-page relative isolate overflow-hidden  pt-[78px] pb-[14px] max-[620px]:pt-[74px]">
      <div className="relative z-[1] mx-auto w-[min(calc(100%_-_7rem),1160px)] max-[900px]:w-[min(calc(100%_-_3rem),760px)] max-[620px]:w-[calc(100%_-_2rem)] max-[380px]:w-[calc(100%_-_1.5rem)]">
        <nav
          className="flex w-max max-w-full items-center gap-[.65rem] rounded-full border border-[rgba(0,200,255,0.08)] bg-[linear-gradient(100deg,rgba(0,200,255,0.08),rgba(26,107,255,0.05))] px-[.9rem] py-[.38rem] text-[.73rem] text-[#bdd5ec]"
          aria-label="Breadcrumb"
          data-aos="fade-right"
          data-aos-duration="700"
        >
          <Link
            className="flex text-[var(--color-accent-cyan)]"
            to="/"
            aria-label="Home"
          >
            <FaHome size={14} fill="currentColor" />
          </Link>
          <span>Home</span>
          <span aria-hidden="true">›</span>
          <span className="text-[var(--color-accent-cyan)]" aria-current="page">
            AI &amp; Automation
          </span>
        </nav>

        <section
          className="relative overflow-hidden px-4 py-14 text-center"
          aria-labelledby="ai-hero-title"
        >
          <div className="relative mx-auto max-w-[1060px]">
            {/* Eyebrow with side lines */}
            <div
              className="mb-3 flex items-center justify-center gap-3"
              data-aos="fade-down"
              data-aos-duration="700"
            >
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#00c8ff]/50" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#00c8ff] uppercase">
                AI &amp; AUTOMATION
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
            </div>

            {/* Hero Title */}
            <h1
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.18] font-bold tracking-[-.035em] text-[#f1f4fc] max-[620px]:text-[clamp(1.75rem,8vw,2.25rem)]"
              id="ai-hero-title"
            >
              Smarter Solutions.{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Greater Possibilities.
              </span>
            </h1>

            {/* Subtitle */}
            <p
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="50"
              className="mx-auto mt-3 mb-9 max-w-[660px] text-[.9rem] leading-[1.6] text-[#b5c4d8] max-[620px]:text-[.82rem]"
            >
              Leverage the power of Artificial Intelligence and automation to
              streamline operations,
              <br className="max-[620px]:hidden" /> boost productivity, and
              unlock new possibilities for your business.
            </p>

            {/* Benefits Container */}
            <div className="grid min-h-[84px] grid-cols-4 rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.12] via-[#0c1428]/85 to-[#0c1428]/90 px-2 py-4 text-left shadow-[0_12px_36px_rgba(0,0,0,0.4)] backdrop-blur-md max-[900px]:grid-cols-2 max-[900px]:gap-y-4 max-[620px]:grid-cols-1">
              {benefits.map(({ title, detail, Icon }, index) => (
                <div
                  key={title}
                  data-aos="zoom-in-up"
                  data-aos-duration="700"
                  data-aos-delay={index * 50}
                  className={`flex min-w-0 items-center gap-3.5 px-5 max-[900px]:px-4 ${
                    index < 3
                      ? "border-r border-[#00c8ff]/15 max-[900px]:border-r-0"
                      : ""
                  } ${
                    index % 2 === 0
                      ? "max-[900px]:border-r max-[900px]:border-[#00c8ff]/15 max-[620px]:border-r-0"
                      : ""
                  }`}
                >
                  {/* Icon Circle */}
                  <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/20 bg-[#00c8ff]/[0.08] text-[#00d2ff] shadow-[inset_0_0_12px_rgba(0,200,255,0.12)]">
                    <Icon
                      size={22}
                      strokeWidth={2.3}
                      className={index === 0 ? "fill-[#00d2ff]" : ""}
                    />
                  </span>

                  {/* Text Content */}
                  <div className="grid min-w-0 gap-0.5">
                    <strong className="truncate text-[.86rem] font-semibold leading-[1.3] text-[#f1f4fc]">
                      {title}
                    </strong>
                    <small className="truncate text-[.75rem] leading-[1.3] text-[#9fb0c7]">
                      {detail}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="relative mt-14 grid grid-cols-[0.88fr_1.12fr] items-center gap-10 max-[900px]:grid-cols-1 max-[900px]:gap-8 max-[620px]:mt-10"
          id="solutions"
          aria-labelledby="ai-solutions-title"
        >
          {/* Left Column: Typography & CTA */}
          <div
            className="max-w-[440px] max-[900px]:max-w-none"
            data-aos="fade-right"
          >
            <Eyebrow className="text-[11px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
              OUR AI SOLUTIONS
            </Eyebrow>

            <h2
              className="mt-2.5 mb-4 text-[clamp(1.9rem,3.3vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.035em] text-[#f1f4fc] max-[620px]:text-[1.85rem]"
              id="ai-solutions-title"
            >
              From Intelligent
              <br className="max-[900px]:hidden" /> Automation to{" "}
              <br className="max-[900px]:hidden" />
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Generative AI
              </span>
            </h2>

            <p className="mb-6 max-w-[410px] text-[0.9rem] leading-[1.65] text-[#b5c4d8] max-[900px]:max-w-[560px] max-[620px]:text-[0.85rem]">
              We build custom AI solutions and automation workflows that help
              you work smarter, not harder. From AI-powered applications to
              intelligent business processes, we&apos;ve got you covered.
            </p>

            <a
              className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(105deg,#00d9ef,#287cff_65%,#8250ff)] px-6 py-2.5 text-[0.84rem] font-semibold tracking-[0.01em] text-[#050b16] no-underline shadow-[0_6px_24px_rgba(0,210,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(40,124,255,0.45)] hover:brightness-110"
              href="#services"
            >
              <span>Explore Our Solutions</span>
              <ArrowRight
                size={17}
                strokeWidth={2.4}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right Column: Image with Ambient Glow & Frame */}
          <div
            className="group relative"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            {/* Subtle ambient backlight behind the image */}
            <div className="pointer-events-none absolute -inset-1 rounded-[22px] bg-gradient-to-tr from-[#00d2ff]/25 via-[#287cff]/15 to-[#9333ea]/25 opacity-75 blur-xl transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative overflow-hidden rounded-[20px] border border-[#00c8ff]/25 p-[1px] shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
              <img
                className="block h-[clamp(250px,26vw,330px)] w-full rounded-[14px] object-cover transition-transform duration-500 group-hover:scale-[1.02] max-[900px]:h-[300px] max-[620px]:h-auto max-[620px]:aspect-[16/10]"
                src={aiIllustration}
                alt="Glowing artificial intelligence brain above a digital processor"
              />
            </div>
          </div>
        </section>

        <section
          className="relative mt-16 max-[620px]:mt-12"
          id="services"
          aria-labelledby="ai-services-title"
        >
          {/* Section Header */}
          <header className="mb-8 text-center">
            <div
              className="mb-2.5 flex items-center justify-center gap-3"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#00c8ff]/50" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
                OUR SERVICES
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
            </div>

            <h2
              className="m-0 text-[clamp(1.55rem,2.7vw,2.25rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
              id="ai-services-title"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              Comprehensive AI &amp; Automation Services
            </h2>

            <p
              className="mt-2 mb-0 text-[0.88rem] text-[#a9bcd4] max-[620px]:text-[0.8rem]"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              End-to-end solutions to help you innovate, automate, and grow.
            </p>
          </header>

          {/* Services 2x2 Grid */}
          <div className="mx-auto grid max-w-[1060px] grid-cols-2 gap-5 max-[820px]:grid-cols-1 max-[620px]:gap-3.5">
            {services.map(({ title, detail, Icon }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={index * 50}
                className="group relative flex min-h-[104px] cursor-pointer items-center gap-4 overflow-hidden rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.11] via-[#0a1326]/85 to-[#081020]/90 px-5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 hover:shadow-[0_14px_36px_rgba(0,210,255,0.14)] max-[620px]:min-h-[88px] max-[620px]:gap-3.5 max-[620px]:px-4 max-[620px]:py-3.5"
              >
                {/* Subtle left inner glow */}
                <div className="pointer-events-none absolute -left-8 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-[#00d2ff]/15 blur-xl transition-opacity duration-250 group-hover:opacity-100" />

                {/* Left Icon Circle */}
                <span className="relative grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/20 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_14px_rgba(0,200,255,0.16)] transition-transform duration-250 group-hover:scale-105 max-[620px]:h-[46px] max-[620px]:w-[46px]">
                  <Icon
                    size={25}
                    strokeWidth={2.1}
                    className="max-[620px]:h-[21px] max-[620px]:w-[21px]"
                  />
                </span>

                {/* Center Text */}
                <div className="relative min-w-0 flex-1 pr-1">
                  <h3 className="mt-0 mb-1 text-[0.95rem] font-semibold leading-[1.3] text-[#f1f4fc] max-[620px]:text-[0.88rem]">
                    {title}
                  </h3>
                  <p className="m-0 max-w-[310px] text-[0.78rem] leading-[1.45] text-[#9fb1c8] max-[620px]:text-[0.73rem]">
                    {detail}
                  </p>
                </div>

                {/* Right Arrow Circle */}
                <span className="relative grid h-[36px] w-[36px] shrink-0 place-items-center rounded-full border border-[#00b4ff]/45 bg-[#091c34]/80 text-[#00d2ff] transition-all duration-250 group-hover:border-[#00e5ff] group-hover:bg-[#00d2ff]/15 max-[620px]:h-[32px] max-[620px]:w-[32px]">
                  <ArrowRight
                    size={17}
                    strokeWidth={2.2}
                    className="transition-transform duration-250 group-hover:translate-x-0.5"
                  />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section
          className="relative mt-16 max-[620px]:mt-12"
          aria-labelledby="ai-industries-title"
        >
          {/* Section Header */}
          <header className="mb-8 text-center">
            <div
              className="mb-2.5 flex items-center justify-center gap-3"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#00c8ff]/50" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
                INDUSTRY APPLICATIONS
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
            </div>

            <h2
              className="m-0 text-[clamp(1.55rem,2.7vw,2.25rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
              id="ai-industries-title"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              Powering Innovation Across Industries
            </h2>
          </header>

          {/* 4-Column Industry Cards */}
          <div className="mx-auto grid max-w-[1060px] grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[620px]:gap-3 max-[420px]:grid-cols-1">
            {industries.map(({ title, detail, Icon, image }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-duration="600"
                data-aos-delay={index * 50}
                className="group relative flex min-h-[142px] items-end overflow-hidden rounded-[14px] border border-[#00c8ff]/15 bg-[#091224] shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d2ff]/40 max-[620px]:min-h-[126px]"
              >
                {/* Background Image */}
                <img
                  src={image}
                  alt={title}
                  className="absolute inset-0 h-full w-full object-cover object-center opacity-75 transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark Bottom Gradient Overlay for High Text Contrast */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040914]/95 via-[#060e20]/55 to-transparent" />

                {/* Bottom Content Row */}
                <div className="relative z-10 flex w-full items-center gap-3 px-3.5 py-3 max-[620px]:gap-2.5 max-[620px]:px-3 max-[620px]:py-2.5">
                  {/* Glassy Dark Icon Box */}
                  <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] border border-white/10 bg-[#071326]/85 text-[#00d2ff] shadow-[0_4px_12px_rgba(0,0,0,0.4)] backdrop-blur-md max-[620px]:h-[34px] max-[620px]:w-[34px]">
                    <Icon
                      size={20}
                      strokeWidth={2.2}
                      className="max-[620px]:h-[17px] max-[620px]:w-[17px]"
                    />
                  </span>

                  {/* Title & Short Detail */}
                  <div className="min-w-0 flex-1">
                    <h3 className="m-0 truncate text-[0.86rem] font-semibold leading-[1.25] text-[#f4f7fd] max-[620px]:text-[0.8rem]">
                      {title}
                    </h3>
                    <p className="mt-0.5 mb-0 truncate text-[0.72rem] leading-[1.3] text-[#b4c5dc] max-[620px]:text-[0.68rem]">
                      {detail}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="relative mt-16 max-[620px]:mt-12"
          aria-labelledby="ai-process-title"
        >
          {/* Section Header */}
          <header className="mb-7" data-aos="fade-up" data-aos-duration="700">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
                OUR PROCESS
              </span>
            </div>

            <h2
              className="m-0 text-[clamp(1.5rem,2.5vw,2.1rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc] max-[620px]:text-[1.4rem]"
              id="ai-process-title"
            >
              A Seamless Journey from Idea to Impact
            </h2>
          </header>

          {/* 4-Step Grid with Cyan Connectors */}
          <div className="grid grid-cols-4 gap-8 max-[960px]:grid-cols-2 max-[960px]:gap-6 max-[620px]:grid-cols-1 max-[620px]:gap-4">
            {steps.map(({ number, title, detail, Icon, iconStyle }, index) => (
              <div className="relative min-w-0" key={number}>
                <article
                  data-aos="fade-right"
                  data-aos-duration="600"
                  data-aos-delay={index * 50}
                  className="group relative flex min-h-[154px] items-start gap-3.5 overflow-hidden rounded-[15px] border border-[#00c8ff]/20 bg-gradient-to-br from-[#07182e]/90 via-[#081326]/90 to-[#061c33]/85 px-4 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 hover:shadow-[0_14px_36px_rgba(0,200,255,0.14)] max-[620px]:min-h-[126px]"
                >
                  {/* Subtle right-side cyan ambient glow */}
                  <div className="pointer-events-none absolute -right-8 -bottom-8 h-24 w-24 rounded-full bg-[#00c8ff]/12 blur-2xl" />

                  {/* Left Circular Step Number */}
                  <span className="relative z-10 grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/20 bg-[#0b2742]/85 text-[0.82rem] font-semibold text-[#00d2ff] shadow-[inset_0_0_10px_rgba(0,200,255,0.14)]">
                    {number}
                  </span>

                  {/* Right Content Block */}
                  <div className="relative z-10 min-w-0 flex-1 pt-0.5">
                    {/* Step Icon */}
                    <div className="mb-2.5 flex items-center">
                      {iconStyle === "cyan-badge" ? (
                        <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-gradient-to-br from-[#00e5ff] via-[#00c8ff] to-[#0284c7] text-[#05101f] shadow-[0_0_16px_rgba(0,200,255,0.4)]">
                          <Icon size={18} strokeWidth={2.6} />
                        </span>
                      ) : (
                        <Icon
                          size={28}
                          strokeWidth={2.2}
                          className={`text-[#00c8ff] ${
                            iconStyle === "cyan-solid" ? "fill-[#00c8ff]" : ""
                          }`}
                        />
                      )}
                    </div>

                    {/* Title & Detail */}
                    <h3 className="mt-0 mb-1 text-[0.9rem] font-semibold leading-[1.3] text-[#f2f5fc]">
                      {title}
                    </h3>
                    <p className="m-0 text-[0.74rem] leading-[1.45] text-[#9fb1c8]">
                      {detail}
                    </p>
                  </div>
                </article>

                {/* Cyan Connector Arrow Between Cards */}
                {index < steps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -right-6 z-20 -translate-y-1/2 text-[#00c8ff] drop-shadow-[0_0_6px_rgba(0,200,255,0.35)] max-[960px]:hidden"
                    size={20}
                    strokeWidth={2.5}
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        <section
          className="group relative mt-14 flex min-h-[126px] items-center justify-between gap-6 overflow-hidden rounded-[18px] bg-[linear-gradient(95deg,#2e0d82_0%,#4b16b8_30%,#232185_54%,#0a5bc0_78%,#00b8f4_100%)] px-7 py-12 shadow-[0_14px_38px_rgba(0,0,0,0.45)] max-[768px]:min-h-0 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4 max-[620px]:mt-10 max-[620px]:px-4 max-[620px]:py-4 mb-[15px] md:mb-[50px]"
          aria-labelledby="ai-cta-title"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          {/* Abstract Wave & Glow Backdrop (No Left Edge Border) */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Center-right sculpted wave / dome shape */}
            <div className="absolute right-[16%] -bottom-16 h-48 w-72 rounded-full bg-[#04132e]/75 blur-xl max-[768px]:hidden" />
            <div className="absolute right-[19%] -top-12 h-40 w-56 rounded-[100%] bg-gradient-to-b from-[#38bdf8]/30 via-[#1d4ed8]/20 to-transparent blur-md max-[768px]:hidden" />

            {/* Far-right cyan highlight */}
            <div className="absolute -right-10 top-0 h-full w-56 bg-gradient-to-l from-[#22d3ee]/25 to-transparent" />
          </div>

          {/* Left Icon + Text */}
          <div className="relative z-10 flex min-w-0 items-center gap-4 max-[620px]:gap-3">
            <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm max-[620px]:h-[36px] max-[620px]:w-[36px]">
              <Sparkles
                size={21}
                strokeWidth={2.2}
                className="fill-white text-white max-[620px]:h-[17px] max-[620px]:w-[17px]"
              />
            </span>

            <div className="min-w-0">
              <h2
                id="ai-cta-title"
                className="m-0 text-[clamp(1.15rem,1.9vw,1.5rem)] font-bold leading-[1.25] tracking-[-0.02em] text-white max-[620px]:text-[1rem]"
              >
                Ready to Automate &amp; Innovate?
              </h2>
              <p className="mt-1 mb-0 text-[0.86rem] leading-[1.45] text-white/85 max-[620px]:text-[0.74rem]">
                Let&apos;s build intelligent solutions together.
              </p>
            </div>
          </div>

          {/* Right White Pill CTA Button */}
          <a
            href="https://calendly.com/quoriongroup-info/30min"
            target="_blank"
            className="relative z-10 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-[0.82rem] font-semibold text-[#071324] no-underline shadow-[0_6px_20px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4f8ff] hover:shadow-[0_10px_24px_rgba(0,0,0,0.3)] max-[768px]:w-full max-[620px]:min-h-[38px] max-[620px]:px-4 max-[620px]:text-[0.76rem]"
          >
            <span>Get a Consultation</span>
            <ArrowRight
              size={16}
              strokeWidth={2.3}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </section>
      </div>
    </main>
  );
}
