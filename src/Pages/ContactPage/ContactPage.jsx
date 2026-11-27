import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  UserRound,
  X,
} from "lucide-react";
import "./ContactPage.css";
import contactIllustration from "../../assets/images/bottom-about.png";

const contactItems = [
  {
    title: "Email Us",
    value: "hello@quoriontech.com",
    Icon: Mail,
    href: "mailto:hello@quoriontech.com",
    tone: "cyan",
  },
  {
    title: "Our Office",
    value: "Dhaka, Bangladesh",
    Icon: MapPin,
    href: "https://maps.google.com/?q=Dhaka+Bangladesh",
    tone: "blue",
  },
  {
    title: "Business Hours",
    value: "Mon - Fri, 9:00 AM - 6:00 PM (BST)",
    Icon: Clock3,
    href: "#business-hours",
    tone: "purple",
  },
];

const socials = [
  { label: "LinkedIn", Icon: LinkedInMark, href: "https://www.linkedin.com/" },
  { label: "X", Icon: X, href: "https://x.com/" },
  { label: "YouTube", Icon: YouTubeMark, href: "https://www.youtube.com/" },
];

function LinkedInMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
    >
      <text
        x="3"
        y="19"
        fontFamily="Arial,sans-serif"
        fontSize="18"
        fontWeight="700"
      >
        in
      </text>
    </svg>
  );
}

function YouTubeMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="currentColor"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.51 3.55 12 3.55 12 3.55s-7.51 0-9.38.52A3 3 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3 3 0 0 0 2.12 2.13c1.87.52 9.38.52 9.38.52s7.51 0 9.38-.52a3 3 0 0 0 2.12-2.13C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.55 15.57V8.43L15.82 12z" />
    </svg>
  );
}

export default function ContactPage() {
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    setIsSending(true);
    setStatus({ type: "idle", message: "" });

    const formData = new FormData(form);
    const templateParams = {
      name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      message: String(formData.get("message") || "").trim() || "(No message provided)",
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      form.reset();
      setStatus({
        type: "success",
        message:
          "Thanks for reaching out! Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus({
        type: "error",
        message:
          "Failed to send your message. Please try again or email hello@quoriontech.com.",
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main className="relative isolate overflow-hidden bg-[#030b18] text-[#ddeeff]">
      <section className="contact-hero relative grid min-h-[420px] place-items-center overflow-hidden bg-[#04091a] px-6 pt-[94px] pb-16 text-center max-[900px]:min-h-[390px] max-[700px]:min-h-[340px] max-[700px]:px-5 max-[700px]:pt-[72px] max-[700px]:pb-[50px] max-[430px]:min-h-[320px] min-[1500px]:min-h-[460px]">
        <div className="relative z-10 w-full max-w-[900px]">
          <p className="mb-[18px] flex items-center justify-center gap-3 text-[12px] font-bold tracking-[0.22em] text-[#45d1ff] uppercase">
            <span className="h-[1.5px] w-[32px] bg-gradient-to-r from-transparent to-[#45d1ff]" />
            CONTACT US
            <span className="h-[1.5px] w-[32px] bg-gradient-to-l from-transparent to-[#45d1ff]" />
          </p>

          <h1
            data-aos="fade-up"
            data-aos-duration="550"
            className="m-0 text-[clamp(2.65rem,5.1vw,4.25rem)] font-bold leading-[1.15] tracking-[-0.03em] text-white max-[700px]:text-[clamp(2.2rem,8.5vw,3.2rem)] max-[430px]:text-[2rem]"
          >
            Let’s Build Something
            <br className="max-[700px]:hidden" /> Greater{" "}
            <span className="bg-gradient-to-r from-[#00e5ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-transparent">
              Together
            </span>
          </h1>

          <p
            data-aos="fade-up"
            data-aos-duration="500"
            data-aos-delay="100"
            className="mx-auto mt-[20px] mb-0 max-w-[600px] text-[15px] leading-[1.75] text-[#cbd5e1] max-[700px]:max-w-[440px] max-[700px]:text-[13.5px]"
          >
            Have a question, need expert advice, or just want to say hello?
            <br className="max-[700px]:hidden" /> We’d love to hear from you.
          </p>
        </div>
      </section>

      <section
        className="relative z-10 mx-auto grid w-[calc(100%-48px)] max-w-[1160px] grid-cols-[minmax(280px,.8fr)_minmax(0,1.35fr)] items-start gap-[clamp(32px,5vw,72px)] max-[900px]:grid-cols-[minmax(250px,.85fr)_minmax(0,1.15fr)] max-[900px]:gap-7 max-[700px]:w-[min(calc(100%-36px),540px)] max-[700px]:grid-cols-1 max-[700px]:gap-7"
        aria-label="Contact information and message form"
      >
        <div className="pt-1 max-[700px]:pt-0">
          <div className="grid gap-[14px]">
            {contactItems.map(({ title, value, Icon, href, tone }, index) => {
              const isPurple = tone === "purple";

              return (
                <a
                  className={`group relative flex min-h-[100px] items-center gap-[18px] overflow-hidden rounded-[16px] border px-[22px] py-[18px] text-inherit no-underline transition duration-200 ${
                    isPurple
                      ? "border-white/10 bg-[radial-gradient(circle_at_12%_50%,rgba(139,92,246,0.09),transparent_42%),linear-gradient(90deg,#0c1026_0%,#080d1f_65%,#070b1a_100%)] hover:border-[#8b5cf6]/45"
                      : "border-white/10 bg-[radial-gradient(circle_at_12%_50%,rgba(34,211,238,0.08),transparent_42%),linear-gradient(90deg,#081529_0%,#071021_65%,#060d1c_100%)] hover:border-[#38bdf8]/45"
                  }`}
                  href={href}
                  id={title === "Business Hours" ? "business-hours" : undefined}
                  key={title}
                  data-aos="fade"
                  data-aos-duration="550"
                  data-aos-delay={index * 50}
                >
                  <span
                    className={`grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full border transition duration-200 ${
                      isPurple
                        ? "border-[#8b5cf6]/25 bg-[#8b5cf6]/10 text-[#a78bfa]"
                        : "border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#22d3ee]"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.9} />
                  </span>

                  <span className="grid min-w-0 flex-1 gap-[4px]">
                    <span className="text-[15.5px] font-semibold tracking-[-0.01em] text-white">
                      {title}
                    </span>
                    <span className="break-words text-[13px] leading-[1.45] text-[#94a3b8]">
                      {value}
                    </span>
                  </span>

                  <ArrowUpRight
                    className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isPurple ? "text-[#8b5cf6]/80" : "text-[#38bdf8]/80"
                    }`}
                    size={19}
                    strokeWidth={1.9}
                  />
                </a>
              );
            })}
          </div>

          <div className="mt-[26px] pt-[4px]">
            <div className="mb-[14px] flex items-center gap-[14px]">
              <h3 className="m-0 shrink-0 text-[14px] font-semibold text-[#e2e8f0]">
                Follow Us
              </h3>
              <span className="h-[1px] flex-1 bg-white/10" />
            </div>

            <div className="flex flex-wrap gap-[12px]">
              {socials.map(({ label, Icon, href }) => (
                <a
                  aria-label={label}
                  className="group"
                  href={href}
                  key={label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="grid h-[44px] w-[44px] place-items-center rounded-full border border-white/10 bg-[#091224] text-[#cbd5e1] transition duration-200 group-hover:border-[#38bdf8]/40 group-hover:text-white">
                    <Icon size={18} strokeWidth={1.85} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <section
          data-aos="fade"
          data-aos-duration="600"
          className="relative overflow-hidden rounded-[20px] border border-[#38bdf8]/30 bg-[#071126]/90 p-[clamp(24px,3.2vw,38px)] shadow-[0_24px_80px_rgba(0,0,0,0.45)] max-[900px]:p-[24px] max-[700px]:px-5 max-[700px]:py-6 max-[430px]:px-[17px] max-[430px]:py-[22px]"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#8b5cf6]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#06b6d4]/15 blur-3xl" />

          <div className="relative z-10 mb-[22px]">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[#22d3ee]/35 bg-[#083344]/50 text-[#22d3ee] shadow-[0_0_16px_rgba(34,211,238,0.28)]">
                <MessageSquare size={15} strokeWidth={2} />
              </span>
              <h2 className="m-0 text-[22px] font-semibold tracking-[-0.02em] text-white max-[700px]:text-[20px]">
                Send Us a Message
              </h2>
            </div>
            <p className="mt-2 mb-0 text-[13.5px] leading-[1.65] text-[#94a3b8]">
              Fill out the form below and we’ll get back to you as soon as
              possible.
            </p>
          </div>

          <form className="relative z-10 grid gap-[15px]" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-[14px] max-[900px]:gap-[11px] max-[520px]:grid-cols-1">
              <label className="grid min-w-0">
                <span className="sr-only">Name</span>
                <span className="flex min-h-[48px] items-center gap-[11px] rounded-[10px] border border-white/10 bg-[#0b1730]/90 px-[14px] text-[#94a3b8] transition duration-200 focus-within:border-[#22d3ee]/70">
                  <UserRound
                    size={17}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#94a3b8]"
                  />
                  <input
                    className="w-full min-w-0 appearance-none !border-0 !bg-transparent text-[13px] text-white !outline-none !ring-0 !shadow-none placeholder:text-[#94a3b8]/80 focus:!outline-none focus:!ring-0 focus:!shadow-none focus-visible:!outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#0b1730_inset]"
                    autoComplete="name"
                    maxLength={120}
                    name="name"
                    placeholder="Your Name *"
                    required
                  />
                </span>
              </label>

              <label className="grid min-w-0">
                <span className="sr-only">Email</span>
                <span className="flex min-h-[48px] items-center gap-[11px] rounded-[10px] border border-white/10 bg-[#0b1730]/90 px-[14px] text-[#94a3b8] transition duration-200 focus-within:border-[#22d3ee]/70">
                  <Mail
                    size={17}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#94a3b8]"
                  />
                  <input
                    className="w-full min-w-0 appearance-none !border-0 !bg-transparent text-[13px] text-white !outline-none !ring-0 !shadow-none placeholder:text-[#94a3b8]/80 focus:!outline-none focus:!ring-0 focus:!shadow-none focus-visible:!outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#0b1730_inset]"
                    autoComplete="email"
                    maxLength={254}
                    name="email"
                    placeholder="Your Email *"
                    required
                    type="email"
                  />
                </span>
              </label>
            </div>

            <label className="grid min-w-0">
              <span className="sr-only">Message (Optional)</span>
              <span className="flex min-h-[138px] items-start gap-[11px] rounded-[10px] border border-white/10 bg-[#0b1730]/90 px-[14px] pt-[13px] pb-[10px] text-[#94a3b8] transition duration-200 focus-within:border-[#22d3ee]/70">
                <MessageSquare
                  size={17}
                  strokeWidth={1.8}
                  className="mt-[2px] shrink-0 text-[#94a3b8]"
                />
                <textarea
                  className="min-h-[112px] w-full min-w-0 resize-y appearance-none !border-0 !bg-transparent text-[13px] leading-[1.6] text-white !outline-none !ring-0 !shadow-none placeholder:text-[#94a3b8]/80 focus:!outline-none focus:!ring-0 focus:!shadow-none focus-visible:!outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#0b1730_inset]"
                  maxLength={5000}
                  name="message"
                  placeholder="Your Message (Optional)"
                  rows={5}
                />
              </span>
            </label>

            <button
              className="mt-1 flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[10px] border-0 bg-gradient-to-r from-[#00e5ff] via-[#3b82f6] to-[#9333ea] px-5 text-[14px] font-semibold text-[#06101d] shadow-[0_8px_28px_rgba(59,130,246,0.35)] transition duration-200 hover:brightness-105 active:scale-[0.99] disabled:cursor-wait disabled:opacity-70"
              disabled={isSending}
              type="submit"
            >
              <span>{isSending ? "Sending…" : "Send Message"}</span>
              <Send size={16} strokeWidth={2.2} />
            </button>

            {status.message && (
              <p
                aria-live="polite"
                className={`mt-0.5 mb-0 text-[12.5px] leading-[1.6] ${
                  status.type === "error" ? "text-[#fda4af]" : "text-[#6ee7b7]"
                }`}
                role="status"
              >
                {status.message}
              </p>
            )}
          </form>
        </section>
      </section>

      <div
        className="relative mt-1 mb-[-16px] w-full overflow-hidden pointer-events-none max-[700px]:mb-[-4px]"
        aria-hidden="true"
      >
        <img
          className="block h-auto w-full object-cover"
          alt=""
          src={contactIllustration}
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-[#030B18] via-[#030B18]/75 to-transparent" />
      </div>
    </main>
  );
}