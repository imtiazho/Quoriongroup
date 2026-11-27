import { useRef, useState } from "react";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { testimonials } from "./testimonialData.js";
import TestimonialCard from "./TestimonialCard.jsx";
import "swiper/css";
import "./Testimonials.css";

export default function Testimonials() {
  const swiperRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section className="quorion-testimonials" aria-labelledby="quorion-testimonials-title">
      <div className="quorion-testimonials__inner">
        <p className="quorion-testimonials__eyebrow">Testimonials</p>
        <h2 className="quorion-testimonials__title" id="quorion-testimonials-title" data-aos="fade-up" data-aos-duration="600">
          Trusted by Innovators Worldwide
        </h2>

        <div className="quorion-testimonials__slider-wrap" data-aos="fade-up" data-aos-duration="600" data-aos-delay="100">
          <Swiper
            className="quorion-testimonials__swiper"
            modules={[A11y]}
            slidesPerView={1}
            slidesPerGroup={1}
            loop
            speed={500}
            spaceBetween={0}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
            a11y={{
              prevSlideMessage: "Previous testimonial",
              nextSlideMessage: "Next testimonial",
              slideLabelMessage: "{{index}} of {{slidesLength}}",
            }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <TestimonialCard testimonial={testimonial} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="quorion-testimonials__pagination" aria-label="Choose a testimonial">
          {testimonials.map((testimonial, index) => (
            <button
              className={`quorion-testimonials__dot${activeSlide === index ? " is-active" : ""}`}
              key={testimonial.id}
              type="button"
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
              onClick={() => swiperRef.current?.slideToLoop(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
