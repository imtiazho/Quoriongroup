import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import aboutUsImage from "../../../assets/images/aboutus.png";
import "./AboutUs.css";

export default function AboutUs() {
  return (
    <section className="quorion-about" aria-labelledby="quorion-about-title">
      <div className="quorion-about__inner">
        <div className="quorion-about__content" data-aos="fade-left" data-aos-delay="100">
          <p className="quorion-about__eyebrow">About Us</p>
          <h2 className="quorion-about__title" id="quorion-about-title">
            <span>Four pillars.</span>
            <span className="quorion-about__title-accent">One partner.</span>
          </h2>
          <p className="quorion-about__description">
            At Quorion Tech LLC, we’re more than a service provider — we’re your
            long-term technology partner, committed to innovation, reliability,
            and growth.
          </p>
          <Link className="quorion-about__link" to="/about">
            Learn More
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} />
          </Link>
        </div>

        <div className="quorion-about__visual" data-aos="fade-right">
          <img
            className="quorion-about__image"
            src={aboutUsImage}
            alt="Quorion Tech LLC office with a sign reading Trusted by 500+ businesses"
            width="1672"
            height="941"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
