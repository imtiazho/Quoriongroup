import { ArrowRight, BarChart3, Check, Cloud, FileText, Gem, Home, Laptop, Lightbulb, Megaphone, Palette, Rocket, Settings, Smartphone, Star, Timer, Trophy, UsersRound } from "lucide-react";
import { Link } from "react-router";
import digitalGrowthImage from "../../assets/images/digital-secvices.png";
import ctaWaveImage from "../../assets/images/ourtimpactleft2.png";
import "./DigitalBusinessServicesPage.css";

const benefits = [
  { title: "Drive Growth", detail: "Scale your business faster", Icon: BarChart3 },
  { title: "Reach More Customers", detail: "Expand your audience", Icon: UsersRound },
  { title: "Improve Efficiency", detail: "Automate & optimize", Icon: Timer },
  { title: "Stay Ahead", detail: "Embrace digital innovation", Icon: Star },
];
const services = [
  { title: "Web Development", description: "Modern, scalable and high-performance websites.", Icon: BarChart3 },
  { title: "Mobile App Development", description: "Powerful mobile apps for iOS and Android.", Icon: Smartphone },
  { title: "UI/UX Design", description: "Beautiful and intuitive designs that convert.", Icon: Palette },
  { title: "Digital Marketing", description: "Grow your brand with data-driven marketing.", Icon: Megaphone },
  { title: "Content & Branding", description: "Stand out with compelling content and identity.", Icon: FileText },
  { title: "Cloud Solutions", description: "Secure, scalable and flexible cloud infrastructure.", Icon: Cloud },
];
const process = [
  { number: "01", title: "Discover", description: "Understand your goals and challenges.", Icon: Lightbulb },
  { number: "02", title: "Plan", description: "Create a tailored digital strategy.", Icon: Settings },
  { number: "03", title: "Build", description: "Develop and optimize your solution.", Icon: Laptop },
  { number: "04", title: "Grow", description: "Scale your business with ongoing support.", Icon: Rocket },
];
const statistics = [
  { value: "500+", label: "Happy Clients", Icon: UsersRound },
  { value: "98.5%", label: "Client Satisfaction", Icon: Star },
  { value: "24/7", label: "Support", Icon: Timer },
  { value: "150+", label: "Projects Delivered", Icon: Trophy },
];
const promises = ["Expert Team & Proven Experience", "Custom Solutions for Your Business", "On-Time Delivery & Ongoing Support"];
function Eyebrow({ children, className = "" }) { return <div className={`digital-page__eyebrow mx-auto mb-[.45rem] flex w-max items-center gap-[.7rem] text-[.68rem] leading-[1.3] font-bold tracking-[.14em] text-[var(--color-accent-cyan)] ${className}`}><span>{children}</span></div>; }
const gradientText = "bg-[linear-gradient(100deg,#00d9f9_0%,#2586ff_56%,#a027ff_100%)] bg-clip-text text-transparent";

export default function DigitalBusinessServicesPage() {
  return (
    <main className="digital-page relative isolate overflow-hidden bg-[#030B18] pt-[76px] pb-[15px] max-[620px]:pt-[74px]">
      <div className="relative z-[1] mx-auto w-[min(calc(100%_-_6.5rem),1160px)] max-[900px]:w-[calc(100%_-_3rem)] max-[620px]:w-[calc(100%_-_2rem)] max-[380px]:w-[calc(100%_-_1.5rem)]">
        <nav className="flex w-max max-w-full items-center gap-[.65rem] rounded-full border border-[rgba(0,200,255,0.08)] bg-[linear-gradient(100deg,rgba(0,200,255,0.08),rgba(26,107,255,0.05))] px-[.9rem] py-[.38rem] text-[.72rem] text-[#bdd5ec]" aria-label="Breadcrumb">
          <Link className="flex text-[var(--color-accent-cyan)]" to="/" aria-label="Home"><Home size={14} fill="currentColor" /></Link><span>Services</span><span aria-hidden="true">›</span><span className="text-[var(--color-accent-cyan)]" aria-current="page">Digital Services</span>
        </nav>
        <section className="text-center" aria-labelledby="digital-hero-title">
          <Eyebrow className="mt-[.65rem] mb-[.55rem] max-[620px]:mt-[.9rem]">DIGITAL BUSINESS SERVICES</Eyebrow>
          <h1 className="m-0 text-[clamp(2rem,3.5vw,2.9rem)] leading-[1.1] font-bold tracking-[-.045em] text-[#eef2fc] max-[620px]:text-[clamp(1.8rem,8vw,2.25rem)]" id="digital-hero-title">Grow Your Business in the<br /><span className={gradientText}>Digital World</span></h1>
          <p className="mx-auto mt-[.45rem] mb-4 text-[.82rem] leading-[1.55] text-[#ccd8e8] max-[620px]:max-w-[35rem] max-[620px]:text-[.77rem]">From strategy to execution, we provide comprehensive digital services to help you<br className="max-[620px]:hidden" /> build a stronger online presence, reach more customers, and achieve sustainable growth.</p>
          <div className="digital-page__benefits grid min-h-[65px] grid-cols-4 rounded-[14px] border border-[rgba(0,200,255,0.15)] px-[.45rem] py-2 max-[620px]:grid-cols-2 max-[620px]:gap-1 max-[620px]:p-[.45rem]">
            {benefits.map(({ title, detail, Icon }, index) => <article className={`flex min-w-0 items-center gap-[.7rem] px-4 text-left max-[900px]:px-[.55rem] max-[620px]:min-h-[59px] max-[620px]:gap-[.4rem] max-[620px]:px-[.4rem] max-[620px]:py-[.3rem] ${index < 3 ? "border-r border-[rgba(139,183,222,0.35)]" : ""} ${index % 2 === 0 ? "max-[620px]:border-r max-[620px]:border-[rgba(139,183,222,0.27)]" : "max-[620px]:border-r-0"}`} key={title}>
              <span className="digital-page__benefit-icon grid h-[47px] w-[47px] shrink-0 place-items-center rounded-full text-[var(--color-accent-cyan)] max-[620px]:h-[37px] max-[620px]:w-[37px]"><Icon className="max-[620px]:h-[23px] max-[620px]:w-[23px]" size={31} strokeWidth={2.3} /></span>
              <span><strong className="block text-[.71rem] leading-[1.35] text-[#f0f4fc] max-[620px]:text-[.64rem] max-[380px]:text-[.59rem]">{title}</strong><small className="mt-[.12rem] block text-[.61rem] leading-[1.3] text-[#bdcce0] max-[620px]:text-[.55rem] max-[380px]:text-[.52rem]">{detail}</small></span>
            </article>)}
          </div>
        </section>

        <section className="mt-9 max-[620px]:mt-[1.7rem]" aria-labelledby="digital-services-title">
          <header className="mb-[.85rem] text-center"><Eyebrow className="mx-auto mb-[.45rem]">OUR DIGITAL SERVICES</Eyebrow><h2 className="m-0 text-[clamp(1.45rem,2.7vw,2rem)] leading-[1.25] font-bold tracking-[-.035em] text-[#edf2fc] max-[620px]:text-[1.42rem]" id="digital-services-title">End-to-End Digital Solutions</h2><p className="mt-[.2rem] mb-0 text-[.74rem] text-[#bdcce0]">Everything you need to thrive in the digital landscape.</p></header>
          <div className="grid grid-cols-3 gap-x-[.85rem] gap-y-[.7rem] max-[900px]:grid-cols-2 max-[620px]:grid-cols-1 max-[620px]:gap-[.6rem]">
            {services.map(({ title, description, Icon }) => <article className="digital-page__service-card flex min-h-[83px] min-w-0 items-center gap-[.7rem] rounded-[13px] border border-[rgba(0,200,255,0.15)] px-[.7rem] py-[.55rem] max-[620px]:min-h-[76px] max-[620px]:px-[.7rem] max-[620px]:py-2" key={title}>
              <span className="digital-page__service-icon grid h-[51px] w-[51px] shrink-0 place-items-center rounded-full text-[var(--color-accent-cyan)]"><Icon className="h-[30px] w-[30px]" size={34} strokeWidth={2.2} /></span>
              <span className="min-w-0 flex-1"><h3 className="m-0 mb-[.12rem] text-[.72rem] leading-[1.25] font-bold text-[#f0f4fc]">{title}</h3><p className="m-0 text-[.63rem] leading-[1.35] text-[#c2d0e1]">{description}</p></span>
              <span className="grid h-[29px] w-[29px] shrink-0 place-items-center rounded-full border border-[rgba(0,138,255,0.7)] text-[var(--color-accent-cyan)]"><ArrowRight size={19} /></span>
            </article>)}
          </div>
        </section>

        <section className="mt-[2.35rem] grid grid-cols-[1.12fr_1fr] items-center gap-[2.2rem] px-[.1rem] max-[900px]:gap-[1.3rem] max-[620px]:mt-[1.7rem] max-[620px]:grid-cols-1 max-[620px]:gap-4" aria-labelledby="digital-partner-title">
          <img className="digital-page__partner-image block w-full aspect-[1.85] rounded-[14px] border border-[rgba(0,200,255,0.27)] object-cover max-[620px]:aspect-[1.7]" src={digitalGrowthImage} alt="Digital dashboard with a rising growth chart and connected business icons" />
          <div className="min-w-0">
            <Eyebrow className="mx-0 mb-[.4rem] justify-start before:hidden">WHY CHOOSE QUORION TECH</Eyebrow>
            <h2 className="mb-2 text-[clamp(1.55rem,2.7vw,2.1rem)] leading-[1.12] font-bold tracking-[-.04em] text-[#edf2fc] max-[620px]:text-[1.75rem]" id="digital-partner-title">Your Trusted Digital<br className="max-[620px]:hidden" /> Growth Partner</h2>
            <p className="mb-[.55rem] text-[.75rem] leading-[1.5] text-[#c4d2e3] max-[620px]:text-[.75rem]">We combine creativity, technology, and strategy to deliver digital solutions that make an impact. Whether you're a startup or an enterprise, we're here to help you grow.</p>
            <ul className="mb-[.65rem] grid list-none gap-[.15rem] p-0">
              {promises.map((promise) => <li className="flex items-center gap-2 text-[.69rem] leading-[1.4] text-[#d5e0ed]" key={promise}><Check className="grid h-[15px] w-[15px] shrink-0 rounded-full bg-[#00c8ff] p-[2px] text-[#061321]" size={15} strokeWidth={3} /><span>{promise}</span></li>)}
            </ul>
            <Link className="inline-flex min-h-[35px] items-center justify-center gap-[.45rem] rounded-full border-0 bg-[linear-gradient(105deg,#00d9ef,#287cff_72%,#8250ff)] px-4 py-2 text-[.68rem] font-bold text-[#061321] no-underline transition-[transform,filter] duration-[180ms] hover:-translate-y-0.5 hover:brightness-110" to="/contact">Let's Work Together <ArrowRight size={16} /></Link>
          </div>
        </section>

        <section className="mt-[1.85rem] max-[620px]:mt-[1.7rem]" aria-labelledby="digital-process-title">
          <header className="mb-3 text-center"><Eyebrow className="mx-auto mb-[.45rem]">OUR PROCESS</Eyebrow><h2 className="m-0 text-[clamp(1.45rem,2.7vw,2rem)] leading-[1.25] font-bold tracking-[-.035em] text-[#edf2fc] max-[620px]:text-[1.42rem]" id="digital-process-title">A Simple Path to Digital Success</h2></header>
          <div className="grid grid-cols-4 gap-[3.2rem] max-[900px]:gap-8 max-[620px]:grid-cols-1 max-[620px]:gap-[.55rem]">
            {process.map(({ number, title, description, Icon }, index) => <div className="relative min-w-0" key={number}>
              <article className="digital-page__step relative min-h-[99px] rounded-[13px] border border-[rgba(0,200,255,0.16)] pt-[.55rem] pr-[.55rem] pb-2 pl-[3.6rem] max-[900px]:pl-[3.1rem] max-[620px]:min-h-[82px] max-[620px]:pt-[.55rem] max-[620px]:pr-[.65rem] max-[620px]:pb-2 max-[620px]:pl-16">
                <span className="absolute top-[.55rem] left-[.65rem] grid h-[34px] w-[34px] place-items-center rounded-full bg-[rgba(0,200,255,0.13)] text-[.78rem] font-bold text-[var(--color-accent-cyan)] max-[900px]:left-[.45rem] max-[620px]:left-[.65rem]">{number}</span>
                <Icon className="digital-page__step-icon max-[620px]:h-[27px] max-[620px]:w-[27px]" size={30} fill={index === 0 || index === 3 ? "currentColor" : "none"} />
                <h3 className="mt-[.12rem] mb-[.1rem] text-[.66rem] leading-[1.25] font-bold text-[#eff4fc] max-[620px]:text-[.73rem]">{title}</h3><p className="m-0 text-[.58rem] leading-[1.35] text-[#c1cfdf] max-[620px]:text-[.64rem]">{description}</p>
              </article>
              {index < process.length - 1 && <ArrowRight className="absolute top-1/2 right-[-2.2rem] -translate-y-1/2 text-[#09caff] max-[900px]:right-[-1.45rem] max-[620px]:hidden" aria-hidden="true" size={25} strokeWidth={2.8} />}
            </div>)}
          </div>
        </section>

        <section className="digital-page__stats mt-[1.1rem] -mx-[.35rem] grid min-h-[69px] grid-cols-4 rounded-[14px] border border-[rgba(0,200,255,0.17)] px-2 py-[.45rem] max-[900px]:px-2 max-[620px]:mx-0 max-[620px]:mt-4 max-[620px]:grid-cols-2 max-[620px]:gap-[.2rem] max-[620px]:p-[.4rem]" aria-label="Digital business results">
          {statistics.map(({ value, label, Icon }, index) => <article className={`flex min-w-0 items-center gap-[.7rem] px-4 max-[900px]:gap-[.45rem] max-[900px]:px-[.55rem] max-[620px]:min-h-[58px] max-[620px]:gap-[.4rem] max-[620px]:px-[.35rem] max-[620px]:py-1 ${index < 3 ? "border-r border-[rgba(146,188,227,0.36)]" : ""} ${index % 2 === 0 ? "max-[620px]:border-r max-[620px]:border-[rgba(146,188,227,0.26)]" : "max-[620px]:border-r-0"}`} key={label}>
            <span className="digital-page__stat-icon grid h-[45px] w-[45px] shrink-0 place-items-center rounded-full text-[var(--color-accent-cyan)] max-[620px]:h-[38px] max-[620px]:w-[38px]"><Icon className="max-[620px]:h-[25px] max-[620px]:w-[25px]" size={33} strokeWidth={2} /></span>
            <span className="grid min-w-0 gap-[.05rem]"><strong className="text-[1.14rem] leading-[1.15] font-bold text-[#f0f4fc] max-[620px]:text-base">{value}</strong><small className="whitespace-nowrap text-[.61rem] leading-[1.3] text-[#c5d3e3] max-[900px]:whitespace-normal max-[620px]:text-[.55rem] max-[380px]:text-[.51rem]">{label}</small></span>
          </article>)}
        </section>

        <section className="digital-page__cta relative mt-4 -mx-[.7rem] flex min-h-[78px] items-center gap-[.95rem] overflow-hidden rounded-[13px] border border-[rgba(0,200,255,0.17)] px-[1.35rem] py-3 max-[620px]:mx-0 max-[620px]:mt-4 max-[620px]:flex-wrap max-[620px]:gap-x-[.65rem] max-[620px]:gap-y-2 max-[620px]:p-[.85rem]" style={{ "--digital-cta-wave": `url(${ctaWaveImage})` }} aria-labelledby="digital-cta-title">
          <span className="digital-page__cta-gem relative z-[1] grid h-[38px] w-[38px] shrink-0 place-items-center text-white max-[620px]:h-8 max-[620px]:w-8"><Gem className="max-[620px]:h-[29px] max-[620px]:w-[29px]" size={36} strokeWidth={1.8} /></span>
          <div className="digital-page__cta-copy relative z-[1] flex-1 max-[620px]:basis-[calc(100%_-_3rem)] max-[380px]:basis-[calc(100%_-_2.5rem)]"><h2 className="m-0 text-[1.08rem] leading-[1.25] font-bold text-white max-[620px]:text-[.97rem]">Ready to Transform Your Digital Presence?</h2><p className="mt-[.14rem] mb-0 text-[.71rem] text-white max-[620px]:text-[.64rem]">Let's build something amazing together.</p></div>
          <Link className="relative z-[1] inline-flex min-h-[35px] shrink-0 items-center justify-center gap-[.45rem] rounded-full border-0 bg-white px-4 py-2 text-[.68rem] font-bold text-[#071324] no-underline transition-[transform,filter] duration-[180ms] hover:-translate-y-0.5 hover:brightness-110 max-[620px]:ml-[2.6rem] max-[380px]:ml-0" to="/contact">Get a Consultation <ArrowRight size={16} /></Link>
        </section>
      </div>
    </main>
  );
}

