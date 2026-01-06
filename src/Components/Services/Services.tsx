import React from "react";
import "./Services.css";
import { FaStar, FaHandshake, FaTruck } from "react-icons/fa";

const Services: React.FC = () => {
  return (
    <section className="services-section" id="services">
      <h2 className="services-title">Our <span>Services</span></h2>

      <div className="services-container">
        <div className="service-card highlight">
          <h3>Why Choose Us?</h3>
          <p className="white-text">
            At our company, we stand out for our commitment to excellence.
            With years of experience, diverse product offerings, and a
            customer-first approach, we are your trusted partner in delivering
            premium food preservatives and additives for food, beverage, and
            pharmaceutical industries.
          </p>
        </div>

        <div className="service-card">
          <FaStar className="service-icon" />
          <h3>We Prioritize Quality</h3>
          <p>
            Quality is the foundation of everything we do. From sourcing raw
            ingredients to rigorous testing, we ensure every product meets
            the highest industry standards.
          </p>
        </div>

        <div className="service-card">
          <FaHandshake className="service-icon" />
          <h3>We are Reliable</h3>
          <p>
            Dependability is at the heart of our business. We guarantee timely
            deliveries, consistent product availability, and excellent
            customer service.
          </p>
        </div>

        <div className="service-card">
          <FaTruck className="service-icon" />
          <h3>We Deliver Worldwide</h3>
          <p>
            No matter where you are, we’ve got you covered. We provide global
            shipping, ensuring every client can access our high-quality
            preservatives and food ingredients.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
