import { Quote } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <article
      className="quorion-testimonials__card"
      aria-label={testimonial.isPlaceholder ? "Temporary testimonial placeholder" : undefined}
    >
      <Quote
        className="quorion-testimonials__quote-mark"
        aria-hidden="true"
        size={28}
        strokeWidth={2.2}
        fill="currentColor"
      />

      <p className="quorion-testimonials__quote">{testimonial.quote}</p>

      <div className="quorion-testimonials__reviewer">
        {/* <span className="quorion-testimonials__avatar" aria-hidden="true">
          {testimonial.avatarSrc ? (
            <img
              src={testimonial.avatarSrc}
              alt=""
              className="quorion-testimonials__avatar-img"
            />
          ) : (
            testimonial.avatarText || "?"
          )}
        </span> */}

        <span className="quorion-testimonials__reviewer-copy">
          <span className="quorion-testimonials__reviewer-name">{testimonial.name}</span>
          <span className="quorion-testimonials__reviewer-role">{testimonial.role}</span>
        </span>
      </div>
    </article>
  );
}