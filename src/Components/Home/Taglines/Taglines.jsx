import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import tagsImage from "../../../assets/images/tags.png";

export default function Taglines() {
  return (
    <div
      aria-labelledby="quorion-taglines-title"
      className="
    relative isolate mx-auto mb-8 lg:mb-20
    flex w-[92%]
    overflow-hidden
    rounded-2xl sm:rounded-3xl
  "
      data-aos="zoom-in-up"
      data-aos-duration="700"
      style={{
        backgroundImage: `url(${tagsImage})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        className="
      relative z-10 flex w-full
      flex-col items-center justify-center
      gap-6
      px-5 py-9
      text-center
      sm:px-8 sm:py-11
      md:gap-8 md:px-10 md:py-12

      lg:px-12 lg:py-14
    "
      >
        {/* Heading & Description */}
        <div
          className="
        flex min-w-0 max-w-[620px]
        flex-col items-center
      "
        >
          <h2
            className="
          text-[25px] leading-[1.2]
          md:font-extrabold tracking-[-0.8px]
          text-white
          drop-shadow-[0_2px_12px_rgba(0,0,0,0.15)]
          sm:text-[34px]
          md:text-[36px]
          lg:text-[42px]
          lg:leading-[1.18]
          font-semibold
        "
            id="quorion-taglines-title"
          >
            Ready to transform your
            <span className="block">business?</span>
          </h2>

          <p
            className="
          mt-3 max-w-[460px]
          text-[13px] leading-relaxed
          font-normal
          text-white/80
          sm:text-[15px]
          lg:text-base
        "
          >
            Let’s build something extraordinary together.
          </p>
        </div>

        {/* CTA Button */}
        <a
          href="https://calendly.com/imtiazhos2001/30min"
          target="_blank"
          className="
        group inline-flex
        w-fit max-w-full shrink-0
        items-center justify-center
        gap-2.5
        rounded-full
        border border-cyan-200/40
        bg-[#00C9E8]
        px-5 py-3
        text-center text-[12px]
        font-bold text-[#03182A]
        shadow-[0_5px_22px_rgba(0,210,255,0.20)]
        transition-all duration-300
        hover:-translate-y-1
        hover:border-cyan-100
        hover:bg-[#35DEFA]
        hover:shadow-[0_8px_30px_rgba(0,210,255,0.35)]
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-white
        sm:px-6 sm:text-sm
        lg:px-7 lg:text-[15px]
      "
        >
          <span>Get a Free Consultation</span>

          <ArrowRight
            aria-hidden="true"
            size={18}
            strokeWidth={2.5}
            className="
          shrink-0
          transition-transform duration-300
          group-hover:translate-x-1
        "
          />
        </a>
      </div>
    </div>
  );
}
