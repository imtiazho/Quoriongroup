import {
  ArrowRight,
  Award,
  Check,
  Clock3,
  CloudCog,
  LockKeyhole,
  MessageCircle,
  Settings,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { Link } from "react-router";
import securityIllustration from "../../assets/images/cyber-sec.png";
import "./CybersecurityPage.css";
import { FaHome } from "react-icons/fa";

const benefits = [
  {
    title: (
      <>
        Proactive Threat
        <br />
        Protection
      </>
    ),
    Icon: ShieldCheck,
  },
  {
    title: (
      <>
        24/7 Security
        <br />
        Monitoring
      </>
    ),
    Icon: Zap,
  },
  {
    title: (
      <>
        Enterprise-Grade
        <br />
        Encryption
      </>
    ),
    Icon: LockKeyhole,
  },
  {
    title: (
      <>
        Compliance
        <br />
        Ready Solutions
      </>
    ),
    Icon: Award,
  },
];
const services = [
  {
    title: "Threat Detection & Response",
    description: "Identify and neutralize threats before they cause harm.",
    Icon: ShieldCheck,
  },
  {
    title: "Network Security",
    description: "Secure your network infrastructure with advanced protection.",
    Icon: LockKeyhole,
  },
  {
    title: "Cloud Security",
    description: "Protect your cloud environment with expert solutions.",
    Icon: CloudCog,
  },
  {
    title: "Security Consulting",
    description: "Get expert advice to build a stronger security strategy.",
    Icon: Settings,
  },
];
const process = [
  {
    number: "01",
    title: "Consult & Assess",
    description: "Understand your needs and assess risks.",
    Icon: MessageCircle,
  },
  {
    number: "02",
    title: "Implement Solutions",
    description: "Deploy the right security measures.",
    Icon: Settings,
  },
  {
    number: "03",
    title: "Monitor & Optimize",
    description: "Keep your systems secure with ongoing monitoring.",
    Icon: ShieldCheck,
  },
  {
    number: "04",
    title: "Grow with Confidence",
    description: "Focus on your business, we'll handle the security.",
    Icon: TrendingUp,
  },
];
const statistics = [
  { value: "500+", label: "Businesses Protected", Icon: Users },
  { value: "99.9%", label: "Threat Block Rate", Icon: ShieldCheck },
  { value: "24/7", label: "Security Support", Icon: Clock3 },
  { value: "150+", label: "Happy Clients", Icon: Star },
];

export default function CybersecurityPage() {
  return (
    <main className="cyber-page relative isolate overflow-hidden bg-[#030B18] pt-[78px] pb-7 max-[620px]:pt-[74px] max-[620px]:pb-5">
      <div className="relative z-[1] mx-auto w-[min(calc(100%_-_6.4rem),1160px)] max-[900px]:w-[calc(100%_-_3rem)] max-[620px]:w-[calc(100%_-_2rem)] max-[380px]:w-[calc(100%_-_1.5rem)]">
        <nav
          className="flex w-max max-w-full items-center gap-[.65rem] rounded-full border border-[rgba(0,200,255,0.09)] bg-[linear-gradient(100deg,rgba(0,200,255,0.08),rgba(26,107,255,0.05))] px-[.9rem] py-[.38rem] text-[.73rem] text-[#bdd5ec]"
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
          <span>Services</span>
          <span aria-hidden="true">›</span>
          <span className="text-[var(--color-accent-cyan)]" aria-current="page">
            Cybersecurity
          </span>
        </nav>

        <section
          className="relative overflow-hidden px-4 py-14 text-center"
          aria-labelledby="cyber-hero-title"
        >
          <div className="relative mx-auto max-w-[1060px]">
            {/* Eyebrow with side lines */}
            <div
              className="mb-3 flex items-center justify-center gap-3 max-[620px]:mt-1"
              data-aos="fade-down"
              data-aos-duration="700"
            >
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#00c8ff]/50" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#00c8ff] uppercase">
                CYBERSECURITY
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
            </div>

            {/* Hero Title */}
            <h1
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.18] font-bold tracking-[-.035em] text-[#f1f4fc] max-[620px]:text-[clamp(1.75rem,8vw,2.25rem)]"
              id="cyber-hero-title"
            >
              Comprehensive{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Cybersecurity
              </span>{" "}
              Services
            </h1>

            {/* Subtitle */}
            <p
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="50"
              className="mx-auto mt-3 mb-9 max-w-[660px] text-[.9rem] leading-[1.6] text-[#b5c4d8] max-[620px]:text-[.82rem]"
            >
              Stay ahead of cyber threats with our end-to-end security
              solutions. We help you protect your data, users, and
              <br className="max-[620px]:hidden" /> business with
              industry-leading security practices and cutting-edge technology.
            </p>

            {/* Benefits Container */}
            <div className="grid min-h-[84px] grid-cols-4 rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.12] via-[#0c1428]/85 to-[#0c1428]/90 px-2 py-4 text-left shadow-[0_12px_36px_rgba(0,0,0,0.4)] backdrop-blur-md max-[900px]:grid-cols-2 max-[900px]:gap-y-4 max-[620px]:grid-cols-1">
              {benefits.map(({ title, detail, Icon }, index) => (
                <div
                  key={title ?? index}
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
                      className={index === 1 ? "fill-[#00d2ff]" : ""}
                    />
                  </span>

                  {/* Text Content */}
                  <div className="grid min-w-0 gap-0.5">
                    <strong className="truncate text-[.86rem] font-semibold leading-[1.3] text-[#f1f4fc]">
                      {title}
                    </strong>
                    {detail && (
                      <small className="truncate text-[.75rem] leading-[1.3] text-[#9fb0c7]">
                        {detail}
                      </small>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="relative mt-14 grid grid-cols-[0.82fr_1.18fr] items-center gap-8 max-[960px]:grid-cols-1 max-[960px]:gap-7 max-[620px]:mt-10"
          aria-labelledby="cyber-services-title"
        >
          {/* Left Column: Eyebrow, Heading, Copy & Pill CTA */}
          <div
            className="max-w-[420px] max-[960px]:max-w-none"
            data-aos="fade-right"
            data-aos-duration="700"
          >
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#00d2ff] uppercase">
                OUR SERVICES
              </span>
              <span className="h-[1px] w-8 bg-[#00c8ff]/50" />
            </div>

            <h2
              className="mt-1 mb-3.5 text-[clamp(1.95rem,3.1vw,2.65rem)] leading-[1.1] font-bold tracking-[-0.035em] text-[#f1f4fc] max-[620px]:text-[1.85rem]"
              id="cyber-services-title"
            >
              Protect. Detect.
              <br className="max-[960px]:hidden" />
              Respond.{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Recover.
              </span>
            </h2>

            <p className="mb-6 max-w-[380px] text-[0.88rem] leading-[1.6] text-[#b5c4d8] max-[960px]:max-w-[560px] max-[620px]:text-[0.82rem]">
              From threat detection to risk management, our cybersecurity
              services cover every layer of your digital ecosystem.
            </p>

            <a
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[linear-gradient(95deg,#00d9ef_0%,#2563eb_55%,#8250ff_100%)] px-6 py-2.5 text-[0.82rem] font-semibold text-[#06101d] no-underline shadow-[0_6px_22px_rgba(0,210,255,0.24)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
              href="#security-feature"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                size={16}
                strokeWidth={2.4}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Right Column: 2x2 Service Cards */}
          <div className="grid grid-cols-2 gap-4 max-[768px]:grid-cols-1 max-[620px]:gap-3.5">
            {services.map(({ title, description, Icon, filled }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={index * 50}
                className="group relative flex min-h-[112px] min-w-0 cursor-pointer items-center gap-4 overflow-hidden rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.11] via-[#0a1326]/85 to-[#081020]/90 px-4.5 py-4 shadow-[0_10px_28px_rgba(0,0,0,0.42)] backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 max-[620px]:min-h-[92px] max-[620px]:gap-3.5 max-[620px]:px-3.5 max-[620px]:py-3"
              >
                {/* Left Glow */}
                <div className="pointer-events-none absolute -left-8 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-[#00d2ff]/14 blur-xl" />

                {/* Left Circular Icon Badge */}
                <span className="relative grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/20 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_14px_rgba(0,200,255,0.16)] transition-transform duration-250 group-hover:scale-105 max-[620px]:h-[46px] max-[620px]:w-[46px]">
                  <Icon
                    size={25}
                    strokeWidth={2.1}
                    className={`${filled ? "fill-[#00d2ff]" : ""} max-[620px]:h-[21px] max-[620px]:w-[21px]`}
                  />
                </span>

                {/* Title & Description */}
                <div className="relative min-w-0 flex-1">
                  <h3 className="mt-0 mb-1 text-[0.92rem] font-semibold leading-[1.3] text-[#f1f4fc] max-[620px]:text-[0.86rem]">
                    {title}
                  </h3>
                  <p className="m-0 text-[0.76rem] leading-[1.42] text-[#9fb1c8] max-[620px]:text-[0.72rem]">
                    {description}
                  </p>
                </div>

                {/* Right Arrow Circle */}
                <span className="relative grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full border border-[#00b4ff]/45 bg-[#091c34]/80 text-[#00d2ff] transition-all duration-250 group-hover:border-[#00e5ff] group-hover:bg-[#00d2ff]/15 max-[620px]:h-[30px] max-[620px]:w-[30px]">
                  <ArrowRight
                    size={16}
                    strokeWidth={2.2}
                    className="transition-transform duration-250 group-hover:translate-x-0.5"
                  />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section
          className="relative my-14 grid min-h-[272px] grid-cols-[1.05fr_0.95fr] items-center overflow-hidden rounded-[18px] border border-[#1d5f8a]/55 bg-[#040c1a] shadow-[0_14px_40px_rgba(0,0,0,0.5)] max-[900px]:my-11 max-[900px]:grid-cols-1 max-[620px]:my-8"
          id="security-feature"
          aria-labelledby="cyber-feature-title"
        >
          {/* Subtle right-side cyan glow matching expected design */}
          <div className="pointer-events-none absolute -right-12 -bottom-16 h-52 w-64 rounded-full bg-[#00b8f4]/14 blur-2xl" />

          {/* Left Illustration Column */}
          <div className="relative flex h-full min-h-[246px] min-w-0 items-center justify-center overflow-hidden px-4 py-3 max-[900px]:min-h-[210px] max-[620px]:min-h-[185px] max-[620px]:px-3">
            <img
              src={securityIllustration}
              data-aos="fade-right"
              data-aos-duration="700"
              alt="Digital globe protected by a glowing shield and padlock"
              className="block h-full max-h-[248px] w-full object-contain max-[620px]:max-h-[180px]"
            />

            {/* Vertical Divider Line */}
            <span
              aria-hidden="true"
              className="ml-3 hidden h-[168px] w-[1px] shrink-0 bg-gradient-to-b from-transparent via-[#38bdf8]/25 to-transparent max-[900px]:hidden md:block"
            />
          </div>

          {/* Right Content Column */}
          <div
            className="relative z-10 px-7 py-6 max-[960px]:px-6 max-[900px]:pt-2 max-[900px]:pb-7 max-[620px]:px-4 max-[620px]:pb-5"
            data-aos="fade-left"
            data-aos-duration="700"
            data-aos-delay="100"
          >
            <span className="block text-[10px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
              STAY SECURE, ALWAYS
            </span>

            <h2
              id="cyber-feature-title"
              className="mt-1 mb-2.5 text-[clamp(1.45rem,2.35vw,1.9rem)] font-bold leading-[1.2] tracking-[-0.03em] text-[#f4f7fd] max-[620px]:text-[1.4rem]"
            >
              Protect Against Evolving Threats
            </h2>

            <p className="mb-4 max-w-[475px] text-[0.8rem] leading-[1.55] text-[#a9bdd6] max-[620px]:text-[0.75rem]">
              We help you stay one step ahead of cybercriminals with real-time
              monitoring, threat intelligence, and robust security strategies
              tailored to your business needs.
            </p>

            <ul className="m-0 grid list-none gap-2 p-0">
              {[
                "Prevent data breaches and financial loss",
                "Ensure business continuity",
                "Build customer trust",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[0.78rem] font-medium leading-[1.45] text-[#dce7f5] max-[620px]:text-[0.73rem]"
                >
                  <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#00b8f4] text-[#04101f]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="relative mt-16 max-[620px]:mt-12"
          aria-labelledby="cyber-process-title"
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
              id="cyber-process-title"
            >
              A Simple Path to Stronger Security
            </h2>
          </header>

          {/* 4-Step Grid with Cyan Connectors */}
          <div className="grid grid-cols-4 gap-8 max-[960px]:grid-cols-2 max-[960px]:gap-6 max-[620px]:grid-cols-1 max-[620px]:gap-4">
            {process.map(({ number, title, description, Icon }, index) => (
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
                      {index === process.length - 1 ? (
                        <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-gradient-to-br from-[#00e5ff] via-[#00c8ff] to-[#0284c7] text-[#05101f] shadow-[0_0_16px_rgba(0,200,255,0.4)]">
                          <Icon size={18} strokeWidth={2.6} />
                        </span>
                      ) : (
                        <Icon
                          size={28}
                          strokeWidth={2.2}
                          className={`text-[#00c8ff] ${
                            index === 0 || index === 2 ? "fill-[#00c8ff]" : ""
                          }`}
                        />
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-0 mb-1 text-[0.9rem] font-semibold leading-[1.3] text-[#f2f5fc]">
                      {title}
                    </h3>
                    <p className="m-0 text-[0.74rem] leading-[1.45] text-[#9fb1c8]">
                      {description}
                    </p>
                  </div>
                </article>

                {/* Cyan Connector Arrow Between Cards */}
                {index < process.length - 1 && (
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
          className="relative my-12 grid min-h-[116px] grid-cols-4 overflow-hidden rounded-[18px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.12] via-[#081326]/92 to-[#00c8ff]/[0.11] px-3 py-5 shadow-[0_14px_38px_rgba(0,0,0,0.48)] backdrop-blur-md max-[900px]:my-9 max-[900px]:grid-cols-2 max-[900px]:gap-y-5 max-[900px]:py-4 max-[620px]:my-7 max-[620px]:grid-cols-1 max-[620px]:gap-3.5 max-[620px]:px-2.5 max-[620px]:py-4"
          aria-label="Cybersecurity results"
        >
          {/* Left Cyan Ambient Glow */}
          <div className="pointer-events-none absolute -left-10 top-1/2 h-44 w-56 -translate-y-1/2 rounded-full bg-[#00d2ff]/16 blur-2xl" />

          {/* Right Cyan Ambient Glow */}
          <div className="pointer-events-none absolute -right-10 top-1/2 h-44 w-56 -translate-y-1/2 rounded-full bg-[#00d2ff]/16 blur-2xl" />

          {statistics.map(({ value, label, Icon }, index) => (
            <div
              key={label}
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay={index * 50}
              className={`group relative z-10 flex min-w-0 items-center gap-3.5 px-5 max-[960px]:px-4 max-[900px]:py-1 max-[620px]:px-3 ${
                index < 3
                  ? "border-r border-[#00c8ff]/15 max-[900px]:border-r-0"
                  : ""
              } ${
                index % 2 === 0
                  ? "max-[900px]:border-r max-[900px]:border-[#00c8ff]/15 max-[620px]:border-r-0"
                  : ""
              }`}
            >
              {/* Circular Icon Badge */}
              <span className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/22 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_12px_rgba(0,200,255,0.15)] transition-transform duration-200 group-hover:scale-105 max-[620px]:h-[44px] max-[620px]:w-[44px]">
                <Icon
                  size={23}
                  strokeWidth={2.2}
                  className="max-[620px]:h-[20px] max-[620px]:w-[20px]"
                />
              </span>

              {/* Stat Value & Label */}
              <div className="grid min-w-0 gap-0.5">
                <strong className="truncate text-[clamp(1.3rem,1.9vw,1.62rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#f4f7fd] max-[620px]:text-[1.22rem]">
                  {value}
                </strong>
                <small className="text-[0.78rem] font-medium leading-[1.35] text-[#a3b5cc] max-[900px]:whitespace-normal max-[620px]:text-[0.73rem]">
                  {label}
                </small>
              </div>
            </div>
          ))}
        </section>

        <section
          className="group relative mt-14 mb-[15px] flex min-h-[126px] items-center justify-between gap-6 overflow-hidden rounded-[18px] bg-[linear-gradient(95deg,#2e0d82_0%,#4b16b8_30%,#232185_54%,#0a5bc0_78%,#00b8f4_100%)] px-7 py-12 shadow-[0_14px_38px_rgba(0,0,0,0.45)] md:mb-[50px] max-[768px]:min-h-0 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4 max-[620px]:mt-10 max-[620px]:px-4 max-[620px]:py-4"
          aria-labelledby="cyber-cta-title"
          data-aos="fade-up"
          data-aos-duration="700"
        >
          {/* Abstract Wave & Glow Backdrop */}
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
              <ShieldCheck
                size={22}
                strokeWidth={2.2}
                className="text-white max-[620px]:h-[18px] max-[620px]:w-[18px]"
              />
            </span>

            <div
              className="min-w-0"
              data-aos="zoom-in-up"
              data-aos-duration="700"
            >
              <h2
                id="cyber-cta-title"
                className="m-0 text-[clamp(1.15rem,1.9vw,1.5rem)] font-bold leading-[1.25] tracking-[-0.02em] text-white max-[620px]:text-[1rem]"
              >
                Ready to Strengthen Your Security?
              </h2>
              <p className="mt-1 mb-0 text-[0.86rem] leading-[1.45] text-white/85 max-[620px]:text-[0.74rem]">
                Let&apos;s build a safer, more secure digital future together.
              </p>
            </div>
          </div>

          {/* Right White Pill CTA Button */}
          <a
            href="https://calendly.com/imtiazhos2001/30min"
            target="_blank"
            data-aos="fade-left"
            data-aos-duration="700"
            data-aos-delay="100"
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
