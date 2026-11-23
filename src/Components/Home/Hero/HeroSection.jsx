import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router";
import HeroStats from "./HeroStats.jsx";
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <main className="quorion-hero" aria-labelledby="quorion-hero-title">
      <div className="quorion-hero__inner">
        <section className="quorion-hero__content">
          <div className="quorion-hero__badge">
            <span className="quorion-hero__badge-light" aria-hidden="true" />
            <span>Next-Gen Technology Partner</span>
          </div>

          <h1 className="quorion-hero__heading" id="quorion-hero-title">
            <span className="quorion-hero__heading-line">The Nerve Center</span>
            <span className="quorion-hero__heading-line">
              of Your <span className="quorion-hero__gradient-text">Digital</span>
            </span>
            <span className="quorion-hero__heading-line quorion-hero__gradient-text">Future</span>
          </h1>

          <p className="quorion-hero__description">
            Quorion Tech delivers cutting-edge solutions — from intelligent automation to ironclad
            cybersecurity — across every layer of your organization.
          </p>

          <div className="quorion-hero__actions">
            <Link className="quorion-hero__button quorion-hero__button--primary" to="/services">
              <span>Explore Our Services</span>
              <ArrowRight aria-hidden="true" size={15} strokeWidth={2.4} />
            </Link>
            <a
              className="quorion-hero__button quorion-hero__button--secondary"
              href="#quorion-hero-stats"
            >
              <span className="quorion-hero__play-icon">
                <Play aria-hidden="true" size={9} fill="currentColor" strokeWidth={1.5} />
              </span>
              <span>Watch Overview</span>
            </a>
          </div>
        </section>
      </div>

      <HeroStats />
    </main>
  );
}
