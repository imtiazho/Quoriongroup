import { ArrowRight, Award, Check, Clock3, CloudCog, Home, LockKeyhole, MessageCircle, Settings, ShieldCheck, Star, TrendingUp, Users, Zap } from "lucide-react";
import { Link } from "react-router";
import securityIllustration from "../../assets/images/cyber-sec.png";
import "./CybersecurityPage.css";

const benefits = [
  { title: <>Proactive Threat<br />Protection</>, Icon: ShieldCheck },
  { title: <>24/7 Security<br />Monitoring</>, Icon: Zap },
  { title: <>Enterprise-Grade<br />Encryption</>, Icon: LockKeyhole },
  { title: <>Compliance<br />Ready Solutions</>, Icon: Award },
];
const services = [
  { title: "Threat Detection & Response", description: "Identify and neutralize threats before they cause harm.", Icon: ShieldCheck },
  { title: "Network Security", description: "Secure your network infrastructure with advanced protection.", Icon: LockKeyhole },
  { title: "Cloud Security", description: "Protect your cloud environment with expert solutions.", Icon: CloudCog },
  { title: "Security Consulting", description: "Get expert advice to build a stronger security strategy.", Icon: Settings },
];
const process = [
  { number: "01", title: "Consult & Assess", description: "Understand your needs and assess risks.", Icon: MessageCircle },
  { number: "02", title: "Implement Solutions", description: "Deploy the right security measures.", Icon: Settings },
  { number: "03", title: "Monitor & Optimize", description: "Keep your systems secure with ongoing monitoring.", Icon: ShieldCheck },
  { number: "04", title: "Grow with Confidence", description: "Focus on your business, we'll handle the security.", Icon: TrendingUp },
];
const statistics = [
  { value: "500+", label: "Businesses Protected", Icon: Users },
  { value: "99.9%", label: "Threat Block Rate", Icon: ShieldCheck },
  { value: "24/7", label: "Security Support", Icon: Clock3 },
  { value: "150+", label: "Happy Clients", Icon: Star },
];

function Eyebrow({ children, centered = false, className = "" }) {
  return <div className={`flex w-max items-center gap-[.7rem] text-[.7rem] leading-[1.3] font-bold tracking-[.13em] text-[var(--color-accent-cyan)] ${centered ? "cyber-page__eyebrow--centered mx-auto" : "mb-[.45rem]"} ${className}`}><span>{children}</span></div>;
}
const gradientText = "bg-[linear-gradient(100deg,#00d9f9_0%,#2586ff_56%,#a027ff_100%)] bg-clip-text text-transparent";

export default function CybersecurityPage() {
  return (
    <main className="cyber-page relative isolate overflow-hidden bg-[#030B18] pt-[78px] pb-7 max-[620px]:pt-[74px] max-[620px]:pb-5">
      <div className="relative z-[1] mx-auto w-[min(calc(100%_-_6.4rem),1160px)] max-[900px]:w-[calc(100%_-_3rem)] max-[620px]:w-[calc(100%_-_2rem)] max-[380px]:w-[calc(100%_-_1.5rem)]">
        <nav className="flex w-max max-w-full items-center gap-[.65rem] rounded-full border border-[rgba(0,200,255,0.09)] bg-[linear-gradient(100deg,rgba(0,200,255,0.08),rgba(26,107,255,0.05))] px-[.9rem] py-[.38rem] text-[.73rem] text-[#bdd5ec]" aria-label="Breadcrumb">
          <Link className="flex text-[var(--color-accent-cyan)]" to="/" aria-label="Home"><Home size={14} fill="currentColor" /></Link><span>Services</span><span aria-hidden="true">›</span><span className="text-[var(--color-accent-cyan)]" aria-current="page">Cybersecurity</span>
        </nav>

        <section className="text-center" aria-labelledby="cyber-hero-title">
          <Eyebrow centered className="mt-[1.45rem] mb-[.55rem] max-[620px]:mt-4">CYBERSECURITY</Eyebrow>
          <h1 className="m-0 text-[clamp(2rem,3.5vw,2.85rem)] leading-[1.18] font-bold tracking-[-.045em] text-[#edf2fc] max-[620px]:text-[clamp(1.8rem,8vw,2.35rem)]" id="cyber-hero-title">Comprehensive <span className={gradientText}>Cybersecurity</span> Services</h1>
          <p className="mx-auto mt-[.45rem] mb-[1.15rem] text-[.86rem] leading-[1.55] text-[#d0daea] max-[620px]:max-w-[36rem] max-[620px]:text-[.79rem]">Stay ahead of cyber threats with our end-to-end security solutions. We help you protect your data, users, and<br className="max-[620px]:hidden" /> business with industry-leading security practices and cutting-edge technology.</p>
          <div className="cyber-page__benefits grid min-h-[67px] grid-cols-4 rounded-[15px] border border-[rgba(0,200,255,0.17)] px-[.45rem] py-[.55rem] text-left shadow-[0_8px_30px_rgba(0,0,0,0.15)] max-[620px]:grid-cols-2 max-[620px]:gap-[.3rem] max-[620px]:p-2">
            {benefits.map(({ title, Icon }, index) => <div className={`flex min-w-0 items-center gap-3 px-[1.15rem] max-[900px]:px-[.55rem] max-[620px]:min-h-[62px] max-[620px]:gap-2 max-[620px]:px-[.45rem] max-[620px]:py-[.35rem] ${index < 3 ? "border-r border-[rgba(139,183,222,0.4)]" : ""} ${index % 2 === 0 ? "max-[620px]:border-r max-[620px]:border-[rgba(139,183,222,0.26)]" : "max-[620px]:border-r-0"}`} key={index}>
              <span className="cyber-page__benefit-icon grid h-12 w-12 shrink-0 place-items-center rounded-full text-[var(--color-accent-cyan)] max-[620px]:h-[38px] max-[620px]:w-[38px]"><Icon className="max-[620px]:h-[23px] max-[620px]:w-[23px]" size={29} fill={index === 1 ? "currentColor" : "none"} /></span>
              <strong className="text-[.75rem] leading-[1.4] font-semibold text-[#f2f5fc] max-[620px]:text-[.68rem]">{title}</strong>
            </div>)}
          </div>
        </section>

        <section className="mt-10 grid grid-cols-[.72fr_1.55fr] items-center gap-8 max-[900px]:mt-8 max-[900px]:grid-cols-1 max-[900px]:gap-5 max-[620px]:mt-[1.7rem] max-[620px]:gap-4" aria-labelledby="cyber-services-title">
          <div className="max-w-[580px]">
            <Eyebrow>OUR SERVICES</Eyebrow>
            <h2 className="mt-[.45rem] mb-[.7rem] text-[clamp(1.9rem,3vw,2.55rem)] leading-[1.08] font-bold tracking-[-.04em] text-[#edf2fc] max-[620px]:text-[2rem]" id="cyber-services-title">Protect. Detect.<br className="max-[900px]:hidden" />Respond. <span className={gradientText}>Recover.</span></h2>
            <p className="mb-[.85rem] max-w-[360px] text-[.82rem] leading-[1.55] text-[#c6d5e6]">From threat detection to risk management, our cybersecurity services cover every layer of your digital ecosystem.</p>
            <a className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full border-0 bg-[linear-gradient(105deg,#00d9ef,#287cff_72%,#8250ff)] px-[1.05rem] py-[.55rem] text-[.72rem] font-bold text-[#071423] no-underline transition-[transform,filter] duration-[180ms] hover:-translate-y-0.5 hover:brightness-110" href="#security-feature">Explore Our Services <ArrowRight size={16} /></a>
          </div>
          <div className="grid grid-cols-2 gap-[.8rem] max-[900px]:gap-[.7rem] max-[620px]:grid-cols-1 max-[620px]:gap-[.6rem]">
            {services.map(({ title, description, Icon }) => <article className="cyber-page__service-card flex min-h-[102px] min-w-0 items-center gap-[.8rem] rounded-[14px] border border-[rgba(0,200,255,0.15)] px-[.8rem] py-[.65rem] max-[620px]:min-h-[83px] max-[620px]:px-[.7rem] max-[620px]:py-[.55rem]" key={title}>
              <span className="cyber-page__service-icon grid h-[58px] w-[58px] shrink-0 place-items-center rounded-full text-[var(--color-accent-cyan)] max-[620px]:h-[50px] max-[620px]:w-[50px]"><Icon className="max-[620px]:h-[31px] max-[620px]:w-[31px]" size={38} strokeWidth={2.1} /></span>
              <span className="min-w-0 flex-1"><h3 className="m-0 mb-[.18rem] text-[.83rem] leading-[1.25] font-bold text-[#f0f4fc]">{title}</h3><p className="m-0 text-[.68rem] leading-[1.4] text-[#bdcce0]">{description}</p></span>
              <span className="grid h-[31px] w-[31px] shrink-0 place-items-center rounded-full border border-[rgba(0,200,255,0.65)] text-[var(--color-accent-cyan)]"><ArrowRight size={18} /></span>
            </article>)}
          </div>
        </section>

        <section className="cyber-page__feature mt-9 grid min-h-[217px] grid-cols-[1fr_1.06fr] items-center overflow-hidden rounded-[17px] border border-[rgba(0,200,255,0.43)] max-[620px]:mt-[1.45rem] max-[620px]:grid-cols-1" id="security-feature" aria-labelledby="cyber-feature-title">
          <div className="flex min-w-0 items-center justify-center self-stretch overflow-hidden border-r border-[rgba(0,200,255,0.25)] py-[.35rem] pr-[1.4rem] pl-2 max-[620px]:h-[190px] max-[620px]:border-r-0 max-[620px]:border-b max-[620px]:border-b-[rgba(0,200,255,0.2)] max-[620px]:px-[.45rem] max-[620px]:py-1">
            <img className="block h-full max-h-[215px] w-full object-contain max-[620px]:max-h-[190px]" src={securityIllustration} alt="Digital globe protected by a glowing shield and padlock" />
          </div>
          <div className="px-8 py-4 max-[900px]:px-5 max-[620px]:p-4">
            <Eyebrow>STAY SECURE, ALWAYS</Eyebrow>
            <h2 className="mt-1 mb-[.45rem] text-[clamp(1.4rem,2.5vw,1.85rem)] leading-[1.2] font-bold tracking-[-.03em] text-[#eef3fc] max-[620px]:text-[1.45rem]" id="cyber-feature-title">Protect Against Evolving Threats</h2>
            <p className="mb-[.55rem] max-w-[510px] text-[.78rem] leading-[1.52] text-[#c4d2e3] max-[620px]:text-[.75rem]">We help you stay one step ahead of cybercriminals with real-time monitoring, threat intelligence, and robust security strategies tailored to your business needs.</p>
            <ul className="m-0 mb-0 grid list-none gap-[.2rem] p-0">
              {["Prevent data breaches and financial loss", "Ensure business continuity", "Build customer trust"].map((item) => <li className="flex items-center gap-[.55rem] text-[.72rem] leading-[1.5] text-[#d6e1ef]" key={item}><Check className="grid h-[18px] w-[18px] shrink-0 rounded-full bg-[#00c8ff] p-[2px] text-[#051322]" size={18} strokeWidth={3} /><span>{item}</span></li>)}
            </ul>
          </div>
        </section>

        <section className="mt-8 text-center max-[620px]:mt-[1.65rem]" aria-labelledby="cyber-process-title">
          <Eyebrow centered className="mb-[.35rem]">OUR PROCESS</Eyebrow>
          <h2 className="mb-[.85rem] text-[clamp(1.45rem,2.6vw,2rem)] leading-[1.2] font-bold tracking-[-.03em] text-[#edf2fc] max-[620px]:text-[1.45rem]" id="cyber-process-title">A Simple Path to Stronger Security</h2>
          <div className="grid grid-cols-4 gap-[3.15rem] text-center max-[900px]:gap-8 max-[620px]:grid-cols-1 max-[620px]:gap-[.6rem]">
            {process.map(({ number, title, description, Icon }, index) => <div className="relative min-w-0" key={number}>
              <article className="cyber-page__step relative min-h-[111px] rounded-[14px] border border-[rgba(0,200,255,0.18)] px-[.65rem] pt-[.65rem] pb-[.55rem] max-[620px]:min-h-[92px] max-[620px]:py-[.65rem] max-[620px]:pr-[.7rem] max-[620px]:pl-[4.2rem] max-[620px]:text-left">
                <span className="absolute top-[.58rem] left-[.7rem] grid h-[37px] w-[37px] place-items-center rounded-full bg-[rgba(0,200,255,0.13)] text-[.83rem] font-bold text-[var(--color-accent-cyan)] max-[620px]:top-[.65rem] max-[620px]:left-[.7rem]">{number}</span>
                <Icon className="cyber-page__step-icon mx-auto mt-[.05rem] mb-[.12rem] text-[#08cfff] max-[620px]:ml-0 max-[620px]:mr-0 max-[620px]:mt-0 max-[620px]:mb-[.15rem]" size={31} fill={index === 0 || index === 2 ? "currentColor" : "none"} />
                <h3 className="m-0 mb-[.18rem] text-[.71rem] leading-[1.25] font-bold text-[#f1f4fc] max-[620px]:text-[.76rem]">{title}</h3><p className="mx-auto my-0 max-w-[170px] text-[.65rem] leading-[1.35] text-[#c2d0e0] max-[620px]:mx-0 max-[620px]:max-w-none ">{description}</p>
              </article>
              {index < process.length - 1 && <ArrowRight className="absolute top-1/2 right-[-2.2rem] -translate-y-1/2 text-[var(--color-accent-cyan)] max-[900px]:right-[-1.55rem] max-[620px]:hidden" aria-hidden="true" size={25} strokeWidth={2.5} />}
            </div>)}
          </div>
        </section>

        <section className="cyber-page__stats mt-[1.8rem] -mx-2 grid min-h-[69px] grid-cols-4 rounded-[15px] border border-[rgba(0,200,255,0.19)] px-[.55rem] py-[.45rem] max-[620px]:mx-0 max-[620px]:mt-5 max-[620px]:grid-cols-2 max-[620px]:gap-1 max-[620px]:p-[.45rem]" aria-label="Cybersecurity results">
          {statistics.map(({ value, label, Icon }, index) => <div className={`flex min-w-0 items-center gap-3 px-5 max-[900px]:gap-2 max-[900px]:px-[.65rem] max-[620px]:min-h-[63px] max-[620px]:gap-2 max-[620px]:px-[.4rem] max-[620px]:py-[.35rem] ${index < 3 ? "border-r border-[rgba(146,188,227,0.39)]" : ""} ${index % 2 === 0 ? "max-[620px]:border-r max-[620px]:border-[rgba(146,188,227,0.26)]" : "max-[620px]:border-r-0"}`} key={label}>
            <span className="cyber-page__stat-icon grid h-12 w-12 shrink-0 place-items-center rounded-full text-[var(--color-accent-cyan)] max-[620px]:h-10 max-[620px]:w-10"><Icon className="max-[620px]:h-[26px] max-[620px]:w-[26px]" size={32} strokeWidth={2} /></span>
            <span className="grid min-w-0 gap-[.05rem]"><strong className="text-xl leading-[1.15] font-bold text-[#f0f4fc] max-[620px]:text-[1.05rem]">{value}</strong><small className="text-[.64rem] leading-[1.3] whitespace-nowrap text-[#c5d3e3] max-[900px]:whitespace-normal max-[620px]:text-[.57rem]">{label}</small></span>
          </div>)}
        </section>

        <section className="cyber-page__cta relative mt-[1.55rem] -mx-[.65rem] flex min-h-[88px] items-center gap-4 overflow-hidden rounded-[15px] border border-[rgba(0,200,255,0.21)] px-[1.55rem] py-[.9rem] max-[620px]:mx-0 max-[620px]:mt-[1.1rem] max-[620px]:flex-wrap max-[620px]:gap-x-[.7rem] max-[620px]:gap-y-[.55rem] max-[620px]:p-[.9rem]" aria-labelledby="cyber-cta-title">
          <span className="grid h-10 w-10 shrink-0 place-items-center text-white"><ShieldCheck size={35} strokeWidth={1.7} /></span>
          <div className="relative z-[1] flex-1 "><h2 className="m-0 text-[1.22rem] leading-[1.25] font-bold text-white " id="cyber-cta-title">Ready to Strengthen Your Security?</h2><p className="mt-[.16rem] mb-0 text-[.78rem] text-white ">Let's build a safer, more secure digital future together.</p></div>
          <Link className="relative z-[1] inline-flex min-h-[38px] shrink-0 items-center justify-center gap-2 rounded-full border-0 bg-white px-[1.05rem] py-[.55rem] text-[.72rem] font-bold text-[#071324] no-underline transition-[transform,filter] duration-[180ms] hover:-translate-y-0.5 hover:brightness-110 max-[620px]:ml-[2.7rem] max-[380px]:ml-0" to="/contact">Get a Consultation <ArrowRight size={16} /></Link>
        </section>
      </div>
    </main>
  );
}


