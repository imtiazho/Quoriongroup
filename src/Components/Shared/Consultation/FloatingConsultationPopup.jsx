import { X } from "lucide-react";
import user from "../../../assets/images/farhad-bhai.jpg";

export default function FloatingConsultationPopup({
  hidden,
  onDismiss,
  onOpen,
}) {
  return (
    <a
    target="_blank"
      href="https://calendly.com/imtiazhos2001/30min"
      aria-label="Free consultation"
      className={`consultation-popup fixed bottom-6 right-6 z-[60] max-[500px]:bottom-3 max-[500px]:right-3 ${
        hidden ? "invisible pointer-events-none" : ""
      }`}
      aria-hidden={hidden}
    >
      <button
        aria-label="Get free consultancy"
        className="group flex min-h-[68px] w-[300px] max-w-[calc(100vw-24px)] cursor-pointer items-center gap-3 rounded-[18px] border border-[#38bdf8]/30 bg-[radial-gradient(circle_at_12%_50%,rgba(34,211,238,0.12),transparent_55%),linear-gradient(115deg,#09172e_0%,#071126_65%,#0a1229_100%)] py-2.5 pl-3 pr-9 text-left text-white shadow-[0_14px_38px_rgba(0,0,0,0.5)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#22d3ee]/60 hover:shadow-[0_18px_44px_rgba(6,182,212,0.16)] focus:outline-none focus-visible:outline-none max-[500px]:min-h-[62px] max-[500px]:w-[272px] max-[500px]:gap-2.5 max-[500px]:rounded-[16px] max-[500px]:pl-2.5 max-[500px]:pr-8"
        onClick={onOpen}
        tabIndex={hidden ? -1 : 0}
        type="button"
      >
        {/* Avatar & Live Indicator */}
        <span className="relative grid size-[44px] shrink-0 place-items-center rounded-full border border-[#22d3ee]/30 bg-[#08253b]/80 text-[#22d3ee] max-[500px]:size-[40px]">
          <img className="rounded-full overflow-hidden" src={user} alt="" />
          <span
            aria-label="Available"
            className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-[#071126] bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
          />
        </span>

        {/* Label */}
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] font-semibold tracking-[-0.015em] text-white transition group-hover:text-[#22d3ee] max-[500px]:text-[14px]">
            Get Free Consultancy
          </span>
          <span className="block truncate text-[11.5px] text-[#94a3b8]">
            30 min • Available now
          </span>
        </span>
      </button>

      {/* Dismiss Button */}
      <button
        aria-label="Dismiss consultation popup"
        className="absolute right-2 top-2 grid size-6 cursor-pointer place-items-center rounded-full border border-white/10 bg-[#0d1d38]/90 text-[#94a3b8] transition duration-150 hover:border-white/25 hover:bg-[#152a4e] hover:text-white focus:outline-none focus-visible:outline-none"
        onClick={onDismiss}
        tabIndex={hidden ? -1 : 0}
        type="button"
      >
        <X aria-hidden="true" size={13} strokeWidth={2.2} />
      </button>
    </a>
  );
}
