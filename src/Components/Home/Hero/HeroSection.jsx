import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import HeroStats from "./HeroStats.jsx";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <main className="quorion-hero" aria-labelledby="quorion-hero-title">
      <div className="quorion-hero__inner">
        <section className="quorion-hero__content">
          <div className="quorion-hero__badge"  data-aos="fade-up" data-aos-duration="700">
            <span className="quorion-hero__badge-light" aria-hidden="true" />
            <span>Next-Gen Technology Partner</span>
          </div>

          <h1 className="quorion-hero__heading" id="quorion-hero-title" data-aos="fade-right" data-aos-duration="700">
            <span className="quorion-hero__heading-line">The Nerve Center</span>
            <span className="quorion-hero__heading-line">
              of Your <span className="quorion-hero__gradient-text">Digital</span>
            </span>
            <span className="quorion-hero__heading-line quorion-hero__gradient-text">Future</span>
          </h1>

          <p className="quorion-hero__description" data-aos="fade-up" data-aos-duration="700">
            Quorion Tech LLC delivers cutting-edge solutions — from intelligent automation to ironclad
            cybersecurity — across every layer of your organization.
          </p>

          <div className="quorion-hero__actions"  data-aos="fade-up" data-aos-duration="700">
            <Link className="quorion-hero__button quorion-hero__button--primary" to="/services">
              <span>Explore Our Services</span>
              <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
            </Link>
          </div>
        </section>
      </div>

      <HeroStats />
    </main>
  );
}
