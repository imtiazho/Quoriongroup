import backgroundImage from "../../../assets/images/Why-Choose-Quorion.png";
import "./WhyChooseUs.css";

const brands = ["Microsoft", "Google", "Meta", "AWS", "Alibaba Cloud"];

function BrandLogo({ brand }) {
  if (brand === "Microsoft") {
    return (
      <svg aria-hidden="true" viewBox="0 0 28 28" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7">
        <path fill="#f25022" d="M1 1h12v12H1z" />
        <path fill="#7fba00" d="M15 1h12v12H15z" />
        <path fill="#00a4ef" d="M1 15h12v12H1z" />
        <path fill="#ffb900" d="M15 15h12v12H15z" />
      </svg>
    );
  }

  if (brand === "Google") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 48" className="h-7 w-7 shrink-0 sm:h-8 sm:w-8">
        <path
          fill="#4285f4"
          d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.7c3.9-3.6 6-8.8 6-14.9Z"
        />
        <path
          fill="#34a853"
          d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5c-1.8 1.2-4.1 2-6.8 2-5.2 0-9.7-3.5-11.3-8.2H5.8v5.2A20 20 0 0 0 24 44Z"
        />
        <path
          fill="#fbbc05"
          d="M12.7 27.9a12 12 0 0 1 0-7.8v-5.2H5.8a20 20 0 0 0 0 18.2l6.9-5.2Z"
        />
        <path
          fill="#ea4335"
          d="M24 11.9c3 0 5.6 1 7.7 3l5.8-5.8C34 5.7 29.5 4 24 4A20 20 0 0 0 5.8 14.9l6.9 5.2c1.6-4.7 6.1-8.2 11.3-8.2Z"
        />
      </svg>
    );
  }

  if (brand === "Meta") {
    return (
      <svg aria-hidden="true" viewBox="0 0 48 32" className="h-6 w-9 shrink-0 sm:h-7 sm:w-10" fill="none">
        <path
          d="M4 23.5C4 15.3 9.2 5 15.5 5c8 0 14.6 22 21 22 4.1 0 7.5-5.7 7.5-11.5C44 8.7 40.3 5 36.5 5 28.2 5 19.7 27 12 27 7.4 27 4 24.8 4 23.5Z"
          stroke="#168cf7"
          strokeWidth="4.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (brand === "AWS") {
    return (
      <svg aria-hidden="true" viewBox="0 0 64 40" className="h-7 w-11 shrink-0 sm:h-8 sm:w-12">
        <text
          x="4"
          y="25"
          fill="currentColor"
          fontFamily="Arial, sans-serif"
          fontSize="27"
          fontWeight="600"
          letterSpacing="-1.5"
        >
          aws
        </text>
        <path
          d="M13 31c13 7 29 7 42-1"
          fill="none"
          stroke="#ff9900"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="m51 27 5 3-4 4"
          fill="none"
          stroke="#ff9900"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (brand === "Alibaba Cloud") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="h-7 w-7 shrink-0 sm:h-8 sm:w-8"
        fill="none"
      >
        <path
          d="M38.5 20.5c0-7.2-5.7-13-12.8-13h-7.4c-7.1 0-12.8 5.8-12.8 13v7c0 7.2 5.7 13 12.8 13h7.4c7.1 0 12.8-5.8 12.8-13v-7Z"
          stroke="#FF6A00"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M17 21.5h11.5c3.3 0 6 2.7 6 6s-2.7 6-6 6H17c-3.3 0-6-2.7-6-6s2.7-6 6-6Z"
          stroke="#FF6A00"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M20 17.5h8.5"
          stroke="#FF6A00"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return null;
}

export default function WhyChooseUs() {
  return (
    <section
      className="why-trust relative isolate flex items-center overflow-hidden bg-[#030B18] px-4 py-20 text-[#EAF4FF] sm:px-8 sm:py-24 lg:min-h-[540px] lg:px-10 lg:py-[115px]"
      aria-labelledby="why-trust-heading"
      style={{ "--why-trust-background": `url("${backgroundImage}")` }}
    >
      <div className="why-trust__edge-fade pointer-events-none absolute inset-0 z-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1060px] flex-col items-center text-center" data-aos="fade-up"
            data-aos-duration="500"
            data-aos-delay="100">
        <div className="mb-5 flex w-full max-w-[540px] items-center justify-center gap-3 sm:gap-4">
          <span className="why-trust__rule why-trust__rule--left h-px flex-1" aria-hidden="true" />
          <p className="rounded-full border border-cyan-400/75 bg-[#030B18]/80 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300 backdrop-blur-md shadow-[0_0_16px_rgba(34,211,238,0.14)] sm:px-5 sm:py-1.5 sm:text-xs">
            OUR TRUST
          </p>
          <span className="why-trust__rule why-trust__rule--right h-px flex-1" aria-hidden="true" />
        </div>

        <h2
          id="why-trust-heading"
          className="text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.03em] text-white"
        >
          Trusted by{" "}
          <span className="bg-gradient-to-r from-[#22d3ee] via-[#38bdf8] to-[#a855f7] bg-clip-text text-transparent">
            Stakeholders
          </span>
        </h2>

        <p className="mt-3 max-w-[640px] text-[13.5px] leading-6 text-[#9FB8D4] sm:text-[15px] sm:leading-7">
          We’re proud to partner with forward-thinking companies worldwide.
        </p>

        <ul className="mt-10 grid w-full grid-cols-2 gap-3.5 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:mt-14 lg:grid-cols-5 lg:gap-4">
          {brands.map((brand) => (
            <li
              key={brand}
              className={
                brand === "OpenAI"
                  ? "col-span-2 mx-auto w-[calc(50%-0.4375rem)] sm:col-span-1 sm:mx-0 sm:w-full"
                  : "min-w-0"
              }
            >
              <div className="why-trust__card flex h-[88px] w-full items-center justify-center gap-2.5 rounded-xl px-3.5 text-white sm:h-[96px] sm:rounded-2xl sm:px-4">
                <BrandLogo brand={brand} />
                <span className="whitespace-nowrap text-[14px] font-medium tracking-[-0.01em] text-[#F1F7FF] sm:text-[16px]">
                  {brand}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}