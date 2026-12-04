import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Clock3, Orbit, ShieldCheck, X } from "lucide-react";
import "./ConsultationModal.css";

const calendlyBaseUrl = import.meta.env.VITE_CALENDLY_URL;

export default function ConsultationModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const widgetContainerRef = useRef(null);
  const [isBooked, setIsBooked] = useState(false);

  const embedUrl = calendlyBaseUrl
    ? `${calendlyBaseUrl}${calendlyBaseUrl.includes("?") ? "&" : "?"}hide_gdpr_banner=1`
    : "";

  useEffect(() => {
    if (!isOpen || !embedUrl) return undefined;
    // setIsBooked(false);

    let cancelled = false;

    const mountCalendly = () => {
      if (cancelled || !window.Calendly || !widgetContainerRef.current) return;
      widgetContainerRef.current.innerHTML = "";
      window.Calendly.initInlineWidget({
        url: embedUrl,
        parentElement: widgetContainerRef.current,
      });
    };

    const scriptId = "calendly-widget-script";
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      script.onload = mountCalendly;
      document.body.appendChild(script);
    } else if (window.Calendly) {
      mountCalendly();
    } else {
      script.addEventListener("load", mountCalendly);
    }

    const handleCalendlyMessage = (event) => {
      if (
        event.origin === "https://calendly.com" &&
        event.data?.event === "calendly.event_scheduled"
      ) {
        setIsBooked(true);
      }
    };

    window.addEventListener("message", handleCalendlyMessage);

    return () => {
      cancelled = true;
      script?.removeEventListener("load", mountCalendly);
      window.removeEventListener("message", handleCalendlyMessage);
    };
  }, [isOpen, embedUrl]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      ) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="consultation-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#020612]/80 px-4 py-4 backdrop-blur-md max-[600px]:items-stretch max-[600px]:px-2 max-[600px]:py-2"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="consultation-dialog-title"
        aria-modal="true"
        className="consultation-dialog hide-scrollbar relative w-full max-w-[960px] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-3xl border border-transparent p-7 text-slate-200 shadow-[0_24px_80px_rgba(0,0,0,0.65)] max-[900px]:p-5 max-[600px]:my-auto max-[600px]:max-h-[calc(100dvh-16px)] max-[600px]:rounded-2xl max-[600px]:p-4"
        ref={dialogRef}
        role="dialog"
      >
        <div
          aria-hidden="true"
          className="consultation-dialog-glow pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        />

        <button
          aria-label="Close consultation booking"
          className="absolute top-5 right-5 z-20 grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white focus:outline-none max-[600px]:top-3.5 max-[600px]:right-3.5"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          <X aria-hidden="true" size={18} />
        </button>

        <header className="relative z-10 mb-5 border-b border-white/[0.08] pb-4 pr-11">
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-950/40 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
              <Orbit
                aria-hidden="true"
                className="text-cyan-400"
                size={13}
                strokeWidth={2}
              />
              <span>Quorion Tech LLC</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
              />
              <span>Live Availability</span>
            </div>
          </div>

          <h1
            className="m-0 text-[23px] font-semibold leading-snug tracking-tight text-white max-[600px]:text-[20px]"
            id="consultation-dialog-title"
          >
            Book Your{" "}
            <span className="consultation-gradient-text font-bold">Free</span>{" "}
            Consultation
          </h1>

          <p className="mt-1 mb-0 text-[13.5px] leading-relaxed text-slate-400">
            Pick an open date and time slot below—you’ll receive an instant
            calendar invite with a Google Meet link.
          </p>
        </header>

        <div className="relative z-10">
          {!embedUrl ? (
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-6 text-center text-[14px] text-amber-200">
              Set <code>VITE_CALENDLY_URL</code> in your <code>.env</code> file
              and restart the dev server to load the booking calendar.
            </div>
          ) : isBooked ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-400/25 bg-[#071124]/90 px-6 py-12 text-center">
              <CheckCircle2
                className="mb-3 text-emerald-400"
                size={44}
                strokeWidth={1.8}
              />
              <h2 className="m-0 text-[20px] font-semibold text-white">
                Consultation Scheduled!
              </h2>
              <p className="mt-2 max-w-[440px] text-[13.5px] leading-relaxed text-slate-300">
                A calendar invitation and meeting link have been sent to your
                email. Looking forward to speaking with you!
              </p>
              <button
                className="mt-5 cursor-pointer rounded-xl bg-gradient-to-r from-[#00e5ff] via-[#3b82f6] to-[#9333ea] px-6 py-2.5 text-[14px] font-semibold text-[#040d1a]"
                onClick={onClose}
                type="button"
              >
                Done
              </button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#071124]">
              <div
                ref={widgetContainerRef}
                style={{ minWidth: "320px", height: "640px" }}
              />
            </div>
          )}
        </div>

        <footer className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 text-[12px] text-slate-400">
          <div className="flex items-center gap-2">
            <Clock3 className="text-cyan-400" size={15} />
            <span>30-Minute 1-on-1 Session • Auto-detected Timezone</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300/90">
            <ShieldCheck size={15} />
            <span>Powered by Calendly</span>
          </div>
        </footer>
      </section>
    </div>
  );
}