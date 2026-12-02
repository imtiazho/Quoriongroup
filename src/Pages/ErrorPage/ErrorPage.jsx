import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { ArrowLeft, Home, RefreshCw, ShieldAlert } from "lucide-react";

export default function ErrorPage() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : undefined;
  const isNotFound = error === undefined || status === 404;

  const errorCode = status || (isNotFound ? "404" : "500");
  const errorMessage = isRouteErrorResponse(error)
    ? error.statusText
    : error instanceof Error
      ? error.message
      : null;

  return (
    <main
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#030B18] px-4 py-16 text-[#ddeeff]"
      role="main"
    >
      {/* Ambient Radial Glows & Rings */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#00d2ff]/12 via-[#3b82f6]/10 to-[#9333ea]/12 blur-3xl" />
      <div className="pointer-events-none absolute top-[-140px] right-[-140px] h-[380px] w-[380px] rounded-full border border-[#00c8ff]/10" />
      <div className="pointer-events-none absolute bottom-[-160px] left-[-160px] h-[420px] w-[420px] rounded-full border border-[#3b82f6]/10" />

      <div className="relative z-[1] mx-auto w-full max-w-[640px]">
        <section
          data-aos="fade-up"
          data-aos-duration="600"
          className="relative overflow-hidden rounded-[22px] border border-[#00c8ff]/25 bg-gradient-to-b from-[#00c8ff]/[0.1] via-[#0a1326]/90 to-[#060e1f]/95 px-6 py-12 text-center shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-12 sm:py-14"
        >
          {/* Top Eyebrow */}
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#00c8ff]/50" />
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#00d2ff] uppercase">
              {isNotFound
                ? "ERROR 404 • NOT FOUND"
                : `SYSTEM ERROR • ${errorCode}`}
            </span>
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#00c8ff]/50" />
          </div>

          {/* Icon Badge */}
          <div className="mx-auto mb-5 grid h-[58px] w-[58px] place-items-center rounded-full border border-[#00c8ff]/25 bg-[#07192e]/90 text-[#00d2ff] shadow-[inset_0_0_16px_rgba(0,200,255,0.18)]">
            <ShieldAlert size={27} strokeWidth={2} />
          </div>

          {/* Giant Gradient Status Code */}
          <div
            aria-hidden="true"
            className="mb-2 select-none bg-gradient-to-r from-[#00d2ff] via-[#3b82f6] to-[#9333ea] bg-clip-text text-[clamp(4rem,12vw,6.25rem)] leading-none font-extrabold tracking-[-0.04em] text-transparent"
          >
            {errorCode}
          </div>

          {/* Title */}
          <h1
            data-aos="fade-up"
            data-aos-duration="550"
            className="m-0 text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#f1f4fc]"
          >
            {isNotFound ? "Lost in the Digital Space" : "Something Went Wrong"}
          </h1>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-duration="550"
            data-aos-delay="50"
            className="mx-auto mt-3 mb-0 max-w-[460px] text-[0.9rem] leading-[1.65] text-[#b5c4d8] max-[620px]:text-[0.83rem]"
          >
            {isNotFound
              ? "The page you are looking for might have been moved, renamed, or doesn't exist anymore."
              : "An unexpected issue occurred while loading this page. Please refresh or return to the homepage."}
          </p>

          {/* Optional Technical Detail Pill for non-404 errors */}
          {!isNotFound && errorMessage && (
            <div className="mx-auto mt-5 max-w-[460px] truncate rounded-full border border-[#00c8ff]/20 bg-[#050d1c]/85 px-4 py-1.5 font-mono text-[0.74rem] text-[#9fb1c8]">
              {errorMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div
            data-aos="fade-up"
            data-aos-duration="550"
            data-aos-delay="100"
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              to="/"
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[linear-gradient(105deg,#00d9ef,#287cff_65%,#8250ff)] px-6 py-2.5 text-[0.84rem] font-semibold tracking-[0.01em] text-[#050b16] no-underline shadow-[0_6px_24px_rgba(0,210,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(40,124,255,0.45)] hover:brightness-110"
            >
              <Home size={16} strokeWidth={2.3} />
              <span>Return Home</span>
            </Link>

            {isNotFound ? (
              <button
                type="button"
                onClick={() => window.history.back()}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#00c8ff]/30 bg-[#07192e]/80 px-5 py-2.5 text-[0.84rem] font-semibold text-[#ddeeff] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00d2ff]/60 hover:bg-[#00c8ff]/10"
              >
                <ArrowLeft size={16} strokeWidth={2.2} />
                <span>Go Back</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#00c8ff]/30 bg-[#07192e]/80 px-5 py-2.5 text-[0.84rem] font-semibold text-[#ddeeff] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00d2ff]/60 hover:bg-[#00d2ff]/10"
              >
                <RefreshCw size={16} strokeWidth={2.2} />
                <span>Try Again</span>
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
