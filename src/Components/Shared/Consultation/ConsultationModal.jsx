import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  LockKeyhole,
  Mail,
  MessageSquare,
  Orbit,
  UserRound,
  X,
} from "lucide-react";
import "./ConsultationModal.css";

const timeSlots = [
  "09:00 AM",
  "02:00 PM",
  "10:00 AM",
  "03:00 PM",
  "11:00 AM",
  "04:00 PM",
];
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const localDateKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function ConsultationCalendar({ selectedDate, onSelectDate }) {
  const today = useMemo(() => {
    const date = new Date();
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }, []);
  const [viewedMonth, setViewedMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const daysInMonth = new Date(
    viewedMonth.getFullYear(),
    viewedMonth.getMonth() + 1,
    0,
  ).getDate();
  const leadingDays = new Date(
    viewedMonth.getFullYear(),
    viewedMonth.getMonth(),
    1,
  ).getDay();
  const monthLabel = viewedMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <section
      aria-label="Choose a consultation date"
      className="relative overflow-hidden rounded-[20px] border border-[#38bdf8]/25 bg-[#071126]/90 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.4)] max-[500px]:p-3.5"
    >
      {/* Subtle Ambient Corner Glows */}
      <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#8b5cf6]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-[#06b6d4]/12 blur-3xl" />

      {/* Month Navigation Header */}
      <div className="relative z-10 mb-4 flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <button
          aria-label="Previous month"
          className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 bg-[#0b1730]/80 text-[#cbd5e1] !outline-none !ring-0 transition duration-200 hover:border-[#22d3ee]/45 hover:bg-[#102244] hover:text-[#22d3ee] focus:!outline-none focus-visible:!outline-none"
          onClick={() =>
            setViewedMonth(
              (month) => new Date(month.getFullYear(), month.getMonth() - 1, 1),
            )
          }
          type="button"
        >
          <ArrowLeft aria-hidden="true" size={17} strokeWidth={2} />
        </button>

        <h2
          className="m-0 text-center text-[17px] font-semibold tracking-[-0.02em] text-white max-[500px]:text-[15.5px]"
          aria-live="polite"
        >
          {monthLabel}
        </h2>

        <button
          aria-label="Next month"
          className="grid size-9 cursor-pointer place-items-center rounded-full border border-white/10 bg-[#0b1730]/80 text-[#cbd5e1] !outline-none !ring-0 transition duration-200 hover:border-[#22d3ee]/45 hover:bg-[#102244] hover:text-[#22d3ee] focus:!outline-none focus-visible:!outline-none"
          onClick={() =>
            setViewedMonth(
              (month) => new Date(month.getFullYear(), month.getMonth() + 1, 1),
            )
          }
          type="button"
        >
          <ArrowRight aria-hidden="true" size={17} strokeWidth={2} />
        </button>
      </div>

      {/* Calendar Grid */}
      <div
        className="relative z-10 grid grid-cols-7 place-items-center gap-1.5 max-[500px]:gap-1"
        role="grid"
        aria-label={monthLabel}
      >
        {/* Weekday Headers */}
        {weekdays.map((day) => (
          <span
            className="grid h-8 w-full place-items-center text-[11.5px] font-semibold tracking-wider text-[#64748b] uppercase"
            key={day}
            role="columnheader"
          >
            {day}
          </span>
        ))}

        {/* Leading Empty Slots */}
        {Array.from({ length: leadingDays }, (_, index) => (
          <span
            aria-hidden="true"
            className="size-9 max-[500px]:size-9"
            key={`blank-${index}`}
          />
        ))}

        {/* Month Days */}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const date = new Date(
            viewedMonth.getFullYear(),
            viewedMonth.getMonth(),
            index + 1,
          );
          const dateKey = localDateKey(date);
          const isPast = date < today;
          const isToday = dateKey === localDateKey(today);
          const isSelected = dateKey === selectedDate;

          return (
            <button
              aria-label={date.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
              aria-pressed={isSelected}
              className={`relative grid size-9 place-items-center rounded-full text-[13.5px] !outline-none !ring-0 transition duration-200 focus:!outline-none focus-visible:!outline-none max-[500px]:size-9 ${
                isSelected
                  ? "consultation-selected-date bg-gradient-to-br from-[#00e5ff] via-[#3b82f6] to-[#8b5cf6] font-bold text-[#040d1a] shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  : isPast
                    ? "cursor-not-allowed text-[#334155]"
                    : "cursor-pointer border border-transparent text-[#e2e8f0] hover:border-[#22d3ee]/35 hover:bg-[#22d3ee]/12 hover:text-white"
              }`}
              disabled={isPast}
              key={dateKey}
              onClick={() => onSelectDate(dateKey)}
              type="button"
            >
              <span>{index + 1}</span>
              {isToday && !isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 h-1 w-1 rounded-full bg-[#22d3ee]"
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ConsultationTimeSlots({ selectedTime, onSelectTime }) {
  return (
    <section
      aria-label="Available time slots"
      className="rounded-[20px] border border-[#1c3355] bg-[rgba(8,19,42,.72)] p-5 max-[500px]:p-4"
    >
      <h2 className="mb-3.5 mt-0 flex items-center gap-2.5 text-[19px] font-semibold tracking-[-.03em] text-white max-[500px]:text-[17px]">
        <Clock3 aria-hidden="true" className="text-[#00d8ee]" size={24} />{" "}
        Available Time Slots
      </h2>
      <div className="grid grid-cols-2 gap-2.5 max-[420px]:gap-2">
        {timeSlots.map((time) => {
          const selected = selectedTime === time;
          return (
            <button
              aria-pressed={selected}
              className={`flex min-h-11 items-center justify-center gap-2.5 rounded-full border px-2 text-[15px] font-medium text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 max-[420px]:gap-1.5 max-[420px]:text-[14px] ${selected ? "consultation-selected-slot border-transparent shadow-[0_0_20px_rgba(0,200,255,.2)]" : "border-[#23314f] bg-[rgba(11,22,45,.72)] hover:border-cyan-400/60 hover:bg-cyan-500/5"}`}
              key={time}
              onClick={() => onSelectTime(time)}
              type="button"
            >
              <Clock3
                aria-hidden="true"
                className="shrink-0 text-[#afc1e8]"
                size={20}
              />
              {time}
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default function ConsultationModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [selectedDate, setSelectedDate] = useState(() =>
    localDateKey(new Date()),
  );
  const [selectedTime, setSelectedTime] = useState(timeSlots[0]);
  const [visitor, setVisitor] = useState({ name: "", email: "", topic: "" });
  const [bookingDraft, setBookingDraft] = useState(null);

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
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [
        ...dialogRef.current.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (
        previouslyFocused instanceof HTMLElement &&
        previouslyFocused.isConnected
      )
        previouslyFocused.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    setBookingDraft({ ...visitor, date: selectedDate, time: selectedTime });
  };

  return (
    <div
      className="consultation-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#010611]/80 px-4 py-4 backdrop-blur-md max-[600px]:items-stretch max-[600px]:px-2 max-[600px]:py-2"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        aria-labelledby="consultation-dialog-title"
        aria-modal="true"
        className="consultation-dialog relative w-full max-w-[1120px] overflow-y-auto rounded-[26px] border border-transparent p-7 text-[#ddeeff] shadow-[0_26px_90px_rgba(0,0,0,.5)] max-h-[calc(100dvh-32px)] max-[900px]:p-5 max-[600px]:my-auto max-[600px]:max-h-[calc(100dvh-16px)] max-[600px]:rounded-[21px] max-[600px]:p-3.5 hide-scrollbar"
        ref={dialogRef}
        role="dialog"
      >
        <div
          aria-hidden="true"
          className="consultation-dialog-glow pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        />
        <button
          aria-label="Close consultation booking"
          className="absolute right-5 top-5 z-20 grid size-10 place-items-center rounded-full border border-white/15 bg-white/[.06] text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-cyan-300 max-[600px]:right-2.5 max-[600px]:top-2.5 max-[600px]:size-9"
          onClick={onClose}
          ref={closeButtonRef}
          type="button"
        >
          <X aria-hidden="true" size={21} />
        </button>

        <header className="relative z-10 mb-5 border-b border-white/10 pb-4 pr-12 max-[600px]:mb-4 max-[600px]:pb-3.5 max-[600px]:pr-10">
          {/* Top Meta Badges */}
          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/25 bg-[#09203b]/80 px-2.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#e2e8f0] uppercase">
              <Orbit
                aria-hidden="true"
                className="text-[#22d3ee]"
                size={14}
                strokeWidth={2}
              />
              <span>Quorion Tech</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-[11.5px] font-medium text-emerald-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
              />
              <span>Available time slots</span>
            </div>
          </div>

          {/* Heading */}
          <h1
            className="m-0 text-[25px] font-semibold leading-[1.2] tracking-[-0.02em] text-white max-[600px]:text-[21px]"
            id="consultation-dialog-title"
          >
            Book Your{" "}
            <span className="consultation-gradient-text bg-gradient-to-r from-[#18d5ff] via-[#5385ff] to-[#bd58ff] bg-clip-text font-bold text-transparent">
              Free
            </span>{" "}
            Consultation
          </h1>

          {/* Subtitle */}
          <p className="mt-1.5 mb-0 text-[13.5px] leading-[1.55] text-[#94a3b8] max-[600px]:text-[13px]">
            Choose a date and find a suitable time to talk with our experts.
          </p>
        </header>

        <div className="relative z-10 grid grid-cols-[1.08fr_1fr] gap-3.5 max-[700px]:grid-cols-1 max-[600px]:gap-3">
          <ConsultationCalendar
            selectedDate={selectedDate}
            onSelectDate={(date) => {
              setSelectedDate(date);
              setBookingDraft(null);
            }}
          />
          <ConsultationTimeSlots
            selectedTime={selectedTime}
            onSelectTime={(time) => {
              setSelectedTime(time);
              setBookingDraft(null);
            }}
          />
        </div>

        <form
          className="relative z-10 mt-3.5 grid grid-cols-3 gap-3 max-[900px]:grid-cols-2 max-[700px]:grid-cols-1 max-[600px]:mt-3 max-[600px]:gap-2.5"
          onSubmit={handleSubmit}
        >
          <label className="consultation-field flex min-h-[52px] items-center gap-2.5 rounded-[14px] border border-[#243753] bg-[rgba(8,24,44,.78)] px-4 text-[#aebdde] transition duration-200 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/15 max-[600px]:min-h-12 max-[600px]:px-3.5">
            <UserRound aria-hidden="true" className="shrink-0" size={20} />
            <span className="sr-only">Your Name</span>
            <input
              autoComplete="name"
              className="min-w-0 flex-1 appearance-none border-0 bg-transparent text-[14px] text-white outline-none placeholder:text-[#b7c3dc] focus:outline-none focus:ring-0 focus-visible:outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#08182c_inset]"
              maxLength={120}
              onChange={(event) => {
                setVisitor((current) => ({
                  ...current,
                  name: event.target.value,
                }));
                setBookingDraft(null);
              }}
              placeholder="Your Name *"
              required
              style={{ outline: "none", boxShadow: "none" }}
              value={visitor.name}
            />
          </label>

          <label className="consultation-field flex min-h-[52px] items-center gap-2.5 rounded-[14px] border border-[#243753] bg-[rgba(8,24,44,.78)] px-4 text-[#aebdde] transition duration-200 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/15 max-[600px]:min-h-12 max-[600px]:px-3.5">
            <Mail aria-hidden="true" className="shrink-0" size={20} />
            <span className="sr-only">Your Email</span>
            <input
              autoComplete="email"
              className="min-w-0 flex-1 appearance-none border-0 bg-transparent text-[14px] text-white outline-none placeholder:text-[#b7c3dc] focus:outline-none focus:ring-0 focus-visible:outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#08182c_inset]"
              maxLength={254}
              onChange={(event) => {
                setVisitor((current) => ({
                  ...current,
                  email: event.target.value,
                }));
                setBookingDraft(null);
              }}
              placeholder="Your Email *"
              required
              style={{ outline: "none", boxShadow: "none" }}
              type="email"
              value={visitor.email}
            />
          </label>

          <label className="consultation-field flex min-h-[52px] items-center gap-2.5 rounded-[14px] border border-[#243753] bg-[rgba(8,24,44,.78)] px-4 text-[#aebdde] transition duration-200 focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-400/15 max-[900px]:col-span-2 max-[700px]:col-span-1 max-[600px]:min-h-12 max-[600px]:px-3.5">
            <MessageSquare aria-hidden="true" className="shrink-0" size={20} />
            <span className="sr-only">Specific topic, optional</span>
            <input
              className="min-w-0 flex-1 appearance-none border-0 bg-transparent text-[14px] text-white outline-none placeholder:text-[#b7c3dc] focus:outline-none focus:ring-0 focus-visible:outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#ffffff] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#08182c_inset]"
              maxLength={240}
              onChange={(event) => {
                setVisitor((current) => ({
                  ...current,
                  topic: event.target.value,
                }));
                setBookingDraft(null);
              }}
              placeholder="Any specific topic? (Optional)"
              style={{ outline: "none", boxShadow: "none" }}
              value={visitor.topic}
            />
          </label>

          <div className="col-span-full mt-0.5 flex items-center justify-between gap-4 border-t border-cyan-400/20 pt-3.5 max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:gap-3 max-[600px]:pt-3">
            <div className="flex shrink-0 items-center gap-3">
              <Clock3 aria-hidden="true" className="text-[#00d7ef]" size={32} />
              <div>
                <p className="m-0 text-[13px] text-[#b2c2dd]">
                  Selected Duration
                </p>
                <p className="mb-0 mt-0.5 text-lg font-semibold text-white">
                  30 Minutes
                </p>
              </div>
            </div>

            <div className="w-full max-w-[640px] max-[700px]:max-w-none">
              <button
                className="flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-3 rounded-[16px] bg-gradient-to-r from-[#00e5ff] via-[#3b82f6] to-[#9333ea] px-4 text-base font-semibold text-[#06101d] shadow-[0_8px_26px_rgba(41,93,255,.22)] transition hover:brightness-110 focus:outline-none focus-visible:outline-none max-[600px]:min-h-12 max-[600px]:rounded-[14px] max-[600px]:text-[15px]"
                style={{ outline: "none" }}
                type="submit"
              >
                <CalendarDays aria-hidden="true" size={21} />
                Continue to Booking <ArrowRight aria-hidden="true" size={21} />
              </button>
              <p className="mb-0 mt-1.5 flex items-center justify-center gap-1.5 text-xs text-[#9baac7]">
                <LockKeyhole aria-hidden="true" size={13} /> Calendly
                integration not connected
              </p>
            </div>
          </div>

          {bookingDraft && (
            <p
              aria-live="polite"
              className="col-span-full m-0 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-sm text-[#b8dded]"
              role="status"
            >
              Your details are ready for booking setup. The booking service is
              not connected, so no consultation has been booked.
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
