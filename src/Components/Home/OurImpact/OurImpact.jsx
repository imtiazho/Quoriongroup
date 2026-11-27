import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router";
import impactImage from "../../../assets/images/ourtimpactleft.png";
import "./OurImpact.css";

const impactHighlights = [
  "Proven expertise in modern technologies",
  "Scalable solutions for every business size",
  "Long-term partnership and support",
];

export default function OurImpact() {
  return (
    <section className="quorion-impact" id="our-impact" aria-labelledby="quorion-impact-title">
      <div className="quorion-impact__visual" data-aos="fade-right">
        <img
          className="quorion-impact__image"
          src={impactImage}
          alt="A glowing network of connections across the globe"
          width="1672"
          height="941"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="quorion-impact__content" data-aos="fade-left" data-aos-delay="100">
        <div className="quorion-impact__content-inner">
          <p className="quorion-impact__eyebrow">Our Impact</p>
          <h2 className="quorion-impact__title" id="quorion-impact-title">
            Building a Smarter,
            <span>More Secure Tomorrow</span>
          </h2>
          <p className="quorion-impact__description">
            From startups to global enterprises, we help businesses harness the
            power of technology with confidence.
          </p>
          <ul className="quorion-impact__highlights">
            {impactHighlights.map((highlight) => (
              <li key={highlight}>
                <span className="quorion-impact__check">
                  <Check aria-hidden="true" size={10} strokeWidth={3} />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <Link className="quorion-impact__link" to="/case-studies">
            Explore Case Studies
            <ArrowRight aria-hidden="true" size={14} strokeWidth={2.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
