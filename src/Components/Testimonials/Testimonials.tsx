import React, { useState, useEffect, useRef } from "react";
import "./Testimonials.css";
import {
  FaChevronLeft,
  FaChevronRight,
  FaQuoteLeft,
  FaQuoteRight,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
} from "react-icons/fa";

// Define props type
interface TestimonialProps {
  isStandalone?: boolean;
}

// Define structure for a testimonial item
interface TestimonialItem {
  name: string;
  text: string;
  stars: number;
  image: string;
}

const Testimonials: React.FC<TestimonialProps> = ({ isStandalone }) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const totalSlides = 5;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      nextSlide();
    }, 4500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [currentSlide]);

  const testimonials: TestimonialItem[] = [
  {
    name: "Okwuibe Chinedu",
    text: "I’ve tried several suppliers in the past, but none matched the quality I get from OmaJones. Their food chemicals and additives are pure, effective, and consistent. My production process has become smoother since I switched to them.",
    stars: 4.5,
    image: "./src/assets/customer-3.jpg",
  },
  {
    name: "Emmanuel John",
    text: "I wasn’t sure at first, but OmaJones proved themselves. Their preservatives, colorants, and other additives are always top-quality. Everything arrives properly sealed and clearly labeled. Truly a dependable supplier!",
    stars: 5,
    image: "./src/assets/customer-1.jpg",
  },
  {
    name: "Sarah Umeh",
    text: "As a small-scale baker, finding safe and affordable additives was hard until I discovered OmaJones. Their stabilizers and flavor enhancers improved my pastries instantly. I now recommend OmaJones to every baker I know.",
    stars: 3.5,
    image: "./src/assets/customer-2.jpg",
  },
  {
    name: "Obafemi Bolawatife",
    text: "I’ve bought fake food chemicals before, so I was skeptical. But OmaJones proved different. Their products are authentic, strong, and exactly as described. My beverages now have consistent taste and texture thanks to their additives.",
    stars: 4.5,
    image: "./src/assets/customer-4.jpg",
  },
  {
    name: "Ifemelu Obinze",
    text: "OmaJones is one of the most professional suppliers I’ve worked with. Their emulsifiers and thickeners perform perfectly in my production line. From order to delivery, everything is smooth and reliable. Highly trustworthy!",
    stars: 5,
    image: "./src/assets/customer-5.jpg",
  },
];


  return (
    <section
      className={`testimonial-section ${isStandalone ? "standalone" : ""}`}
      id="testimonials"
    >
      <div className="testimonial-wrap">
        <h1 className="over-head"><span>OmaJones</span> Customer's Review...</h1>
        <br />

        <span className="arrow left" onClick={prevSlide}>
          <FaChevronLeft />
        </span>
        <span className="arrow right" onClick={nextSlide}>
          <FaChevronRight />
        </span>

        <ul className="dots" id="testim-dots">
          {testimonials.map((_, index) => (
            <li
              key={index}
              className={`dot ${currentSlide === index ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            ></li>
          ))}
        </ul>

        <div className="content-test" id="testim-content">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={
                currentSlide === index
                  ? "active"
                  : index === (currentSlide - 1 + totalSlides) % totalSlides
                  ? "inactive"
                  : ""
              }
            >
              <div className="test-img">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="customer-pics"
                />
              </div>
              <h2 className="customer-name">{testimonial.name}</h2>
              <p className="test-text">
                <FaQuoteLeft style={{ marginRight: 5 }} />
                {testimonial.text}
                <FaQuoteRight style={{ marginLeft: 5 }} />
              </p>
              <br />
              <div className="star-box">
                {Array.from({ length: 5 }).map((_, i) => {
                  const rating = testimonial.stars;
                  return (
                    <span key={i}>
                      {rating >= i + 1 ? (
                        <FaStar style={{ color: "goldenrod" }} />
                      ) : rating >= i + 0.5 ? (
                        <FaStarHalfAlt style={{ color: "goldenrod" }} />
                      ) : (
                        <FaRegStar style={{ color: "goldenrod" }} />
                      )}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
