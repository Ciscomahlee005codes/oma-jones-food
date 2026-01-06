import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  return (
    <section className="intro-section" id="home">
      <div className="section-contain">
        <div className="intro-text">
          <span className="welcome">Welcome to OmaJones</span>
          <p className="intro-text-1">
            Your trusted dealer for high-quality food chemicals, additives, and flavor enhancers.
          </p>
          <p className="intro-text-2">
            Delivering innovative solutions for safety, taste, and longer shelf-life.
          </p>

          <div className="contain-link">
            <a href="#products" className="section-link">
              View Our Products
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
