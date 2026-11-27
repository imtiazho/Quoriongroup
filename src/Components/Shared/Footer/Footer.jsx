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

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="currentColor">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1 1.92-.7 2.38-1.34.1-.7.39-1.18.7-1.45-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3.01-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.15a10.7 10.7 0 0 1 5.58 0c2.13-1.44 3.06-1.15 3.06-1.15.61 1.54.23 2.68.12 2.96.71.79 1.14 1.8 1.14 3.01 0 4.29-2.61 5.24-5.1 5.51.4.34.75 1.02.75 2.06v3.31c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Contact", to: "/contact" },
];

const serviceLinks = [
  { label: "Helpdesk Support", to: "/services" },
  { label: "AI & Automation", to: "/services/ai-automation" },
  { label: "Cybersecurity", to: "/services/cybersecurity" },
  { label: "Digital Business Services", to: "/services/digital-business-services" },
];

const socialPlatforms = [
  { label: "LinkedIn", Icon: LinkedInIcon },
  { label: "X", Icon: X },
  { label: "YouTube", Icon: YoutubeIcon },
  { label: "GitHub", Icon: GithubIcon },
];

export default function Footer() {
  return (
    <footer className="quorion-footer">
      {/* Left & Right Ambient Glows */}
      <div className="quorion-footer__glow quorion-footer__glow--left" aria-hidden="true" />
      <div className="quorion-footer__glow quorion-footer__glow--right" aria-hidden="true" />

      <div className="quorion-footer__main quorion-footer__layer">
        <div className="quorion-footer__inner quorion-footer__columns">
          <div className="quorion-footer__brand-column" data-aos="fade-up" data-aos-duration="600">
            <Link className="quorion-footer__brand" to="/" aria-label="Quorion Tech home">
              <span className="quorion-footer__brand-mark" aria-hidden="true">Q</span>
              <span>Quorion Tech</span>
            </Link>
            <p className="quorion-footer__tagline">Innovate Today. Empowering Tomorrow.</p>
            <ul className="quorion-footer__socials" aria-label="Social platforms">
              {socialPlatforms.map(({ label, Icon }) => (
                <li key={label}>
                  <span className="quorion-footer__social-icon" role="img" aria-label={label}>
                    <Icon aria-hidden="true" size={21} strokeWidth={2.4} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <nav className="quorion-footer__link-column" aria-label="Quick links" data-aos="fade-up" data-aos-duration="600" data-aos-delay="50">
            <h2 className="quorion-footer__heading">Quick Links</h2>
            <ul className="quorion-footer__link-list">
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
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
          <p>© 2026 Quorion Tech. All rights reserved.</p>
          <nav className="quorion-footer__legal" aria-label="Legal links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/sitemap">Sitemap</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
