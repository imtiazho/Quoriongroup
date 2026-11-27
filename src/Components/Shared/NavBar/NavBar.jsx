import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router";
import "./NavBar.css";
import logo from '../../../assets/logos/full-logo.png';

const navigationLinks = [
  { label: "Home", to: "/", end: true },
  { label: "AI & Automation", to: "/services/ai-automation" },
  { label: "Cybersecurity", to: "/services/cybersecurity" },
  { label: "Digital Services", to: "/services/digital-business-services" },
  { label: "Contact", to: "/contact" },
];

export default function NavBar({ onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 40);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`site-navbar${isScrolled ? " site-navbar--scrolled" : ""}`}
    >
      <div className="site-navbar__inner">
        <Link
          className="site-navbar__brand w-[120px]"
          to="/"
          aria-label="Quorion home"
          onClick={closeMenu}
        >
          {/* <span className="site-navbar__brand-accent">Q</span>uorion */}
          <img src={logo} alt="" />
        </Link>

        <nav className="site-navbar__desktop-nav" aria-label="Main navigation">
          {navigationLinks.map(({ label, to, end }) => (
            <NavLink
              className={({ isActive }) =>
                `site-navbar__link${isActive ? " site-navbar__link--active" : ""}`
              }
              end={end}
              key={to}
              to={to}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <a
          className="site-navbar__consultation"
          onClick={onOpenConsultation}
          target="_blank"
          href="https://calendly.com/imtiazhos2001/30min"

        >
          <span>Get a Consultation</span>
          <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
        </a>

        <button
          aria-controls="mobile-primary-navigation"
          aria-expanded={isMenuOpen}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="site-navbar__menu-toggle"
          onClick={() => setIsMenuOpen((open) => !open)}
          ref={menuButtonRef}
          type="button"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" size={23} />
          ) : (
            <Menu aria-hidden="true" size={23} />
          )}
        </button>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="site-navbar__mobile-nav"
        hidden={!isMenuOpen}
        id="mobile-primary-navigation"
      >
        {navigationLinks.map(({ label, to, end }) => (
          <NavLink
            className={({ isActive }) =>
              `site-navbar__mobile-link${isActive ? " site-navbar__mobile-link--active" : ""}`
            }
            end={end}
            key={to}
            onClick={closeMenu}
            to={to}
          >
            {label}
          </NavLink>
        ))}
        <a
          target="_blank"
          href="https://calendly.com/imtiazhos2001/30min"
          className="site-navbar__mobile-consultation"
          onClick={() => {
            closeMenu();
          }}
        >
          Get a Consultation <ArrowRight aria-hidden="true" size={16} />
        </a>
      </nav>
    </header>
  );
}
