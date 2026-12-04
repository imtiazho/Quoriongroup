import { X } from "lucide-react";
import { Link } from "react-router";
import "./Footer.css";

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <text x="3" y="19" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="700">in</text>
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.51 3.55 12 3.55 12 3.55s-7.51 0-9.38.52A3 3 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3 3 0 0 0 2.12 2.13c1.87.52 9.38.52 9.38.52s7.51 0 9.38-.52a3 3 0 0 0 2.12-2.13C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

const serviceLinks = [
  { label: "Helpdesk Support", to: "/contact" },
  { label: "AI & Automation", to: "/ai-automation" },
  { label: "Cybersecurity", to: "/cybersecurity" },
  { label: "Digital Business Services", to: "/digital-business-services" },
];

// const socialPlatforms = [
//   { label: "LinkedIn", Icon: LinkedInIcon },
//   { label: "X", Icon: X },
//   { label: "YouTube", Icon: YoutubeIcon },
// ];

export default function Footer() {
  return (
    <footer className="quorion-footer">
      {/* Left & Right Ambient Glows */}
      <div className="quorion-footer__glow quorion-footer__glow--left" aria-hidden="true" />
      <div className="quorion-footer__glow quorion-footer__glow--right" aria-hidden="true" />

      <div className="quorion-footer__main quorion-footer__layer">
        <div className="quorion-footer__inner quorion-footer__columns">
          <div className="quorion-footer__brand-column" data-aos="fade-up" data-aos-duration="600">
            <Link className="quorion-footer__brand" to="/" aria-label="Quorion Tech LLC home">
              <span className="quorion-footer__brand-mark" aria-hidden="true">Q</span>
              <span>Quorion Tech LLC</span>
            </Link>
            <p className="quorion-footer__tagline">Innovate Today. Empowering Tomorrow.</p>
            {/* <ul className="quorion-footer__socials" aria-label="Social platforms">
              {socialPlatforms.map(({ label, Icon }) => (
                <li key={label}>
                  <span className="quorion-footer__social-icon" role="img" aria-label={label}>
                    <Icon aria-hidden="true" size={21} strokeWidth={2.4} />
                  </span>
                </li>
              ))}
            </ul> */}
          </div>

          <nav className="quorion-footer__link-column" aria-label="Quick links" data-aos="fade-up" data-aos-duration="600" data-aos-delay="50">
            <h2 className="quorion-footer__heading">Quick Links</h2>
            <ul className="quorion-footer__link-list">
              {quickLinks.map(({ label, to }) => (
                <li className="outline-none" key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="quorion-footer__link-column" aria-label="Our services" data-aos="fade-up" data-aos-duration="600" data-aos-delay="100">
            <h2 className="quorion-footer__heading">Our Services</h2>
            <ul className="quorion-footer__link-list">
              {serviceLinks.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="quorion-footer__bottom quorion-footer__layer">
        <div className="quorion-footer__inner quorion-footer__bottom-inner">
          <p>© 2026 Quorion Tech LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
