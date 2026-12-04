import { ChartNoAxesColumnIncreasing, Star, Users, Zap } from "lucide-react";

const stats = [
  { value: "50+", label: "Successful Clients", Icon: Users },
  {
    value: "99.9%",
    label: "Uptime Guarantee",
    Icon: ChartNoAxesColumnIncreasing,
  },
  { value: "24/7", label: "Always-On Support", Icon: Zap },
  { value: "20+", label: "Certified Experts", Icon: Star },
];

export default function HeroStats() {
  return (
    <ul
      className="quorion-hero__stats"
      id="quorion-hero-stats"
      aria-label="Quorion Tech LLC at a glance"
    >
      {stats.map(({ value, label, Icon }, index) => (
        <li className="quorion-hero__stat" key={label} data-aos="fade-up" data-aos-duration="750" data-aos-delay={index * 50}>
          <span className="quorion-hero__stat-icon" aria-hidden="true">
            <Icon size={27} strokeWidth={2.1} />
          </span>
          <span className="quorion-hero__stat-copy">
            <strong className="quorion-hero__stat-value">{value}</strong>
            <span className="quorion-hero__stat-label">{label}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
