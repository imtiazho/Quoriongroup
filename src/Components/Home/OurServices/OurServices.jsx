import { ArrowRight, Cloud, Cpu, Shield } from "lucide-react";
import "./OurServices.css";
import { Link } from "react-router";

const serviceItems = [
  {
    title: "AI & Automation",
    description: "Intelligent solutions to automate workflows and unlock productivity.",
    Icon: Cpu,
    link: "/ai-automation"
  },
  {
    title: "Cybersecurity",
    description: "Advanced protection to keep your data and business safe.",
    Icon: Shield,
    link: "/cybersecurity"
  },
  {
    title: "Digital Business Services",
    description: "End-to-end digital solutions for growth and scalability.",
    Icon: Cloud,
    link: "/digital-business-services"
  },
];

function LearnMoreLink({ className = "", link }) {
  return (
    <Link className={`quorion-services__learn-more ${className}`} to={link}>
      Learn More
      <ArrowRight aria-hidden="true" size={16} strokeWidth={2.5} />
    </Link>
  );
}

export default function OurServices() {
  return (
    <section className="quorion-services" id="our-services" aria-labelledby="quorion-services-title">
      <div className="quorion-services__inner">
            <div className="quorion-services__cards">
          {serviceItems.map(({ title, description, Icon, link }, index) => (
            <article className="quorion-services__card" key={title} data-aos="fade-up" data-aos-duration="600" data-aos-delay={index * 50}>
              <div className="quorion-services__icon">
                <Icon aria-hidden="true" size={38} strokeWidth={1.8} />
              </div>
              <h3 className="quorion-services__card-title">{title}</h3>
              <p className="quorion-services__card-description">{description}</p>
              <LearnMoreLink link={link} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
