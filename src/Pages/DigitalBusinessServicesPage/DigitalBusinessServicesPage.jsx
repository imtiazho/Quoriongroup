import {
  ArrowRight,
  BarChart3,
  Check,
  Cloud,
  FileText,
  Gem,
  Laptop,
  Lightbulb,
  Megaphone,
  Palette,
  Rocket,
  Settings,
  Smartphone,
  Star,
  Timer,
  Trophy,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router";
import digitalGrowthImage from "../../assets/images/digital-secvices.png";
import ctaWaveImage from "../../assets/images/ourtimpactleft2.png";
import "./DigitalBusinessServicesPage.css";
import { FaHome } from "react-icons/fa";

const benefits = [
  {
    title: "Drive Growth",
    detail: "Scale your business faster",
    Icon: BarChart3,
  },
  {
    title: "Reach More Customers",
    detail: "Expand your audience",
    Icon: UsersRound,
  },
  { title: "Improve Efficiency", detail: "Automate & optimize", Icon: Timer },
  { title: "Stay Ahead", detail: "Embrace digital innovation", Icon: Star },
];

const services = [
  {
    title: "Web Development",
    description: "Modern, scalable and high-performance websites.",
    Icon: BarChart3,
  },
  {
    title: "Mobile App Development",
    description: "Powerful mobile apps for iOS and Android.",
    Icon: Smartphone,
  },
  {
    title: "UI/UX Design",
    description: "Beautiful and intuitive designs that convert.",
    Icon: Palette,
  },
  {
    title: "Digital Marketing",
    description: "Grow your brand with data-driven marketing.",
    Icon: Megaphone,
  },
  {
    title: "Content & Branding",
    description: "Stand out with compelling content and identity.",
    Icon: FileText,
  },
  {
    title: "Cloud Solutions",
    description: "Secure, scalable and flexible cloud infrastructure.",
    Icon: Cloud,
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description: "Understand your goals and challenges.",
    Icon: Lightbulb,
  },
  {
    number: "02",
    title: "Plan",
    description: "Create a tailored digital strategy.",
    Icon: Settings,
  },
  {
    number: "03",
    title: "Build",
    description: "Develop and optimize your solution.",
    Icon: Laptop,
  },
  {
    number: "04",
    title: "Grow",
    description: "Scale your business with ongoing support.",
    Icon: Rocket,
  },
];

const statistics = [
  { value: "500+", label: "Happy Clients", Icon: UsersRound },
  { value: "98.5%", label: "Client Satisfaction", Icon: Star },
  { value: "24/7", label: "Support", Icon: Timer },
  { value: "20+", label: "Projects Delivered", Icon: Trophy },
];

const promises = [
  "Expert Team & Proven Experience",
  "Custom Solutions for Your Business",
  "On-Time Delivery & Ongoing Support",
];

export default function DigitalBusinessServicesPage() {
  return (
    <main className="digital-page relative isolate overflow-hidden bg-[#030B18] pt-[76px] pb-[15px] max-[620px]:pt-[74px]">
      <div className="relative z-[1] mx-auto w-[min(calc(100%_-_6.5rem),1160px)] max-[900px]:w-[calc(100%_-_3rem)] max-[620px]:w-[calc(100%_-_2rem)] max-[380px]:w-[calc(100%_-_1.5rem)]">
        <nav
          data-aos="fade-right"
          data-aos-duration="700"
          className="flex w-max max-w-full items-center gap-[.65rem] rounded-full border border-[rgba(0,200,255,0.08)] bg-[linear-gradient(100deg,rgba(0,200,255,0.08),rgba(26,107,255,0.05))] px-[.9rem] py-[.38rem] text-[.72rem] text-[#bdd5ec]"
          aria-label="Breadcrumb"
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
            Digital Services
          </span>
        </nav>

        <section
          className="relative overflow-hidden px-4 py-14 text-center"
          aria-labelledby="digital-hero-title"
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
                DIGITAL BUSINESS SERVICES
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
            </div>

            {/* Hero Title */}
            <h1
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.18] font-bold tracking-[-.035em] text-[#f1f4fc] max-[620px]:text-[clamp(1.75rem,8vw,2.25rem)]"
              id="digital-hero-title"
            >
              Grow Your Business in the
              <br />
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Digital World
              </span>
            </h1>

            {/* Subtitle */}
            <p
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="50"
              className="mx-auto mt-3 mb-9 max-w-[660px] text-[.9rem] leading-[1.6] text-[#b5c4d8] max-[620px]:text-[.82rem]"
            >
              From strategy to execution, we provide comprehensive digital
              services to help you
              <br className="max-[620px]:hidden" /> build a stronger online
              presence, reach more customers, and achieve sustainable growth.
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
          className="relative mt-14 max-[620px]:mt-10"
          aria-labelledby="digital-services-title"
        >
          {/* Section Header */}
          <header className="mb-8 text-center max-[620px]:mb-6">
            <div
              className="mb-2.5 flex items-center justify-center gap-3"
              data-aos="fade-up"
              data-aos-duration="700"
            >
              <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#00c8ff]/50" />
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
                OUR DIGITAL SERVICES
              </span>
              <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
            </div>

            <h2
              data-aos="fade-up"
              data-aos-duration="700"
              className="m-0 text-[clamp(1.5rem,2.7vw,2.15rem)] leading-[1.2] font-bold tracking-[-0.035em] text-[#f1f4fc] max-[620px]:text-[1.45rem]"
              id="digital-services-title"
            >
              End-to-End{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Digital Solutions
              </span>
            </h2>

            <p
              data-aos="fade-up"
              data-aos-duration="700"
              className="mx-auto mt-2.5 mb-0 max-w-[540px] text-[0.86rem] leading-[1.55] text-[#a9bdd6] max-[620px]:text-[0.78rem]"
            >
              Everything you need to thrive in the digital landscape.
            </p>
          </header>

          {/* 3-Column Services Grid */}
          <div className="grid grid-cols-3 gap-4 max-[960px]:grid-cols-2 max-[960px]:gap-3.5 max-[620px]:grid-cols-1 max-[620px]:gap-3">
            {services.map(({ title, description, Icon }, index) => (
              <article
                key={title}
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay={(index % 3) * 50}
                className="group relative flex min-h-[104px] min-w-0 cursor-pointer items-center gap-3.5 overflow-hidden rounded-[16px] border border-[#00c8ff]/20 bg-gradient-to-r from-[#00c8ff]/[0.11] via-[#0a1326]/88 to-[#060e1d]/95 px-4 py-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.42)] backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 hover:shadow-[0_14px_34px_rgba(0,200,255,0.12)] max-[620px]:min-h-[90px] max-[620px]:gap-3 max-[620px]:px-3.5 max-[620px]:py-3"
              >
                {/* Subtle Left Cyan Glow */}
                <div className="pointer-events-none absolute -left-8 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-[#00d2ff]/14 blur-xl" />

                {/* Left Circular Icon Badge */}
                <span className="relative z-10 grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full border border-[#00c8ff]/20 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_12px_rgba(0,200,255,0.15)] transition-transform duration-250 group-hover:scale-105 max-[620px]:h-[44px] max-[620px]:w-[44px]">
                  <Icon
                    size={23}
                    strokeWidth={2.2}
                    className="max-[620px]:h-[20px] max-[620px]:w-[20px]"
                  />
                </span>

                {/* Title & Description */}
                <div className="relative z-10 min-w-0 flex-1">
                  <h3 className="mt-0 mb-1 truncate text-[0.88rem] font-semibold leading-[1.3] text-[#f1f4fc] max-[620px]:text-[0.84rem]">
                    {title}
                  </h3>
                  <p className="m-0 line-clamp-2 text-[0.74rem] leading-[1.42] text-[#9fb1c8] max-[620px]:text-[0.71rem]">
                    {description}
                  </p>
                </div>

                {/* Right Circular Arrow Badge */}
                <span className="relative z-10 grid h-[32px] w-[32px] shrink-0 place-items-center rounded-full border border-[#00b4ff]/40 bg-[#091c34]/85 text-[#00d2ff] transition-all duration-250 group-hover:border-[#00e5ff] group-hover:bg-[#00d2ff]/15 max-[620px]:h-[28px] max-[620px]:w-[28px]">
                  <ArrowRight
                    size={15}
                    strokeWidth={2.2}
                    className="transition-transform duration-250 group-hover:translate-x-0.5"
                  />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section
          className="my-20 grid grid-cols-[1.08fr_0.92fr] items-center gap-10 max-[960px]:gap-7 max-[900px]:my-16 max-[900px]:grid-cols-1 max-[620px]:my-12 max-[620px]:gap-5"
          aria-labelledby="digital-partner-title"
        >
          {/* Left Image */}
          <div
            className="min-w-0 overflow-hidden rounded-[16px]"
            data-aos="fade-right"
            data-aos-duration="700"
          >
            <img
              src={digitalGrowthImage}
              alt="Digital dashboard with a rising growth chart and connected business icons"
              className="block aspect-[1.82] w-full object-cover object-center max-[620px]:aspect-[1.68]"
            />
          </div>

          {/* Right Content Column */}
          <div
            className="min-w-0"
            data-aos="fade-left"
            data-aos-duration="700"
            data-aos-delay="100"
          >
            {/* Eyebrow */}
            <div className="mb-2 flex items-center gap-2.5">
              <span className="text-[10.5px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
                WHY CHOOSE Quorion Tech LLC
              </span>
              <span className="h-[1px] w-7 bg-[#00c8ff]/45" />
            </div>

            {/* Heading */}
            <h2
              id="digital-partner-title"
              className="mt-1 mb-3 text-[clamp(1.6rem,2.7vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.035em] text-[#f4f7fd] max-[620px]:text-[1.5rem]"
            >
              Your Trusted Digital{" "}
              <span className="bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
                Growth Partner
              </span>
            </h2>

            {/* Description */}
            <p className="mb-4 max-w-[490px] text-[0.84rem] leading-[1.62] text-[#a9bdd6] max-[620px]:text-[0.78rem]">
              We combine creativity, technology, and strategy to deliver digital
              solutions that make an impact. Whether you&apos;re a startup or an
              enterprise, we&apos;re here to help you grow.
            </p>

            {/* Promises List */}
            <ul className="m-0 mb-6 grid list-none gap-2.5 p-0">
              {promises.map((promise) => (
                <li
                  key={promise}
                  className="flex items-center gap-2.5 text-[0.81rem] font-medium leading-[1.45] text-[#dce7f5] max-[620px]:text-[0.75rem]"
                >
                  <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#00c8ff] text-[#04101f]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>{promise}</span>
                </li>
              ))}
            </ul>

            {/* CTA Pill Button */}
            <Link
              to="/contact"
              className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[linear-gradient(95deg,#00d9ef_0%,#2563eb_55%,#8250ff_100%)] px-6 py-2.5 text-[0.8rem] font-semibold text-[#06101d] no-underline transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 max-[620px]:w-full max-[620px]:min-h-[40px]"
            >
              <span>Let&apos;s Work Together</span>
              <ArrowRight
                size={16}
                strokeWidth={2.4}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>

        <section
          className="relative mt-16 max-[620px]:mt-12"
          aria-labelledby="digital-process-title"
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
              id="digital-process-title"
            >
              A Simple Path to Digital Success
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
                  className="group digital-page__step relative flex min-h-[154px] items-start gap-3.5 overflow-hidden rounded-[15px] border border-[#00c8ff]/20 bg-gradient-to-br from-[#07182e]/90 via-[#081326]/90 to-[#061c33]/85 px-4 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00d2ff]/45 hover:shadow-[0_14px_36px_rgba(0,200,255,0.14)] max-[620px]:min-h-[126px]"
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
                      <Icon
                        className="digital-page__step-icon text-[#00c8ff] max-[620px]:h-[27px] max-[620px]:w-[27px]"
                        size={28}
                        strokeWidth={2.2}
                        fill={
                          index === 0 || index === 3 ? "currentColor" : "none"
                        }
                      />
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-0 mb-1 text-[0.9rem] leading-[1.3] font-semibold text-[#f2f5fc]">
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
          data-aos="fade-up"
          data-aos-duration="700"
          className="group digital-page__cta relative mt-14 mb-[15px] flex min-h-[126px] items-center justify-between gap-6 overflow-hidden rounded-[18px] bg-[linear-gradient(95deg,#2e0d82_0%,#4b16b8_30%,#232185_54%,#0a5bc0_78%,#00b8f4_100%)] px-7 py-12 shadow-[0_14px_38px_rgba(0,0,0,0.45)] max-[768px]:min-h-0 max-[768px]:flex-col max-[768px]:items-start max-[768px]:gap-4 max-[620px]:mt-10 max-[620px]:px-4 max-[620px]:py-4 md:mb-[50px]"
          style={{ "--digital-cta-wave": `url(${ctaWaveImage})` }}
          aria-labelledby="digital-cta-title"
        >
          {/* Abstract Wave & Glow Backdrop */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Center-right sculpted wave / dome shape */}
            <div className="absolute -bottom-16 right-[16%] h-48 w-72 rounded-full bg-[#04132e]/75 blur-xl max-[768px]:hidden" />
            <div className="absolute -top-12 right-[19%] h-40 w-56 rounded-[100%] bg-gradient-to-b from-[#38bdf8]/30 via-[#1d4ed8]/20 to-transparent blur-md max-[768px]:hidden" />

            {/* Far-right cyan highlight */}
            <div className="absolute top-0 -right-10 h-full w-56 bg-gradient-to-l from-[#22d3ee]/25 to-transparent" />
          </div>

          {/* Left Icon + Text */}
          <div
            className="digital-page__cta-copy relative z-10 flex min-w-0 items-center gap-4 max-[620px]:gap-3"
            data-aos="zoom-in-up"
            data-aos-duration="700"
          >
            <span className="digital-page__cta-gem grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm max-[620px]:h-[36px] max-[620px]:w-[36px]">
              <Gem
                size={22}
                strokeWidth={2}
                className="text-white max-[620px]:h-[18px] max-[620px]:w-[18px]"
              />
            </span>

            <div className="min-w-0">
              <h2
                id="digital-cta-title"
                className="m-0 text-[clamp(1.15rem,1.9vw,1.5rem)] leading-[1.25] font-bold tracking-[-0.02em] text-white max-[620px]:text-[1rem]"
              >
                Ready to Transform Your Digital Presence?
              </h2>
              <p className="mt-1 mb-0 text-[0.86rem] leading-[1.45] text-white/85 max-[620px]:text-[0.74rem]">
                Let&apos;s build something amazing together.
              </p>
            </div>
          </div>

          {/* Right White Pill CTA Button */}
          <a
            href="https://calendly.com/quoriongroup-info/30min"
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
