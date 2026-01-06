import React from "react";
import "./About.css";
import AboutImg from "../../assets/slide-3.jpg"; 
import { FaCheckCircle } from "react-icons/fa";

const About: React.FC = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src={AboutImg} alt="About Company" />
        </div>

        <div className="about-content">
          <h2 className="about-title">About <span>OmaJones</span></h2>
          <h3 className="about-subtitle">
            Learn More About <span>OmaJones</span>
          </h3>
          <p className="about-intro">
            Pioneering the supply of premium food preservatives and additives
            with a commitment to quality, innovation, and customer satisfaction
            across the food, beverage, and pharmaceutical industries.
          </p>

          <div className="about-points">
            <div className="about-point">
              <FaCheckCircle className="about-icon" />
              <div>
                <h4>Trusted Industry Expertise</h4>
                <p>
                  With years of experience in the food preservative and ingredient
                  industry, we’ve become a trusted name for supplying
                  high-quality and effective preservation solutions.
                </p>
              </div>
            </div>

            <div className="about-point">
              <FaCheckCircle className="about-icon" />
              <div>
                <h4>Commitment to Quality</h4>
                <p>
                  Quality is at the core of everything we do. All our products
                  undergo strict testing to meet regulatory standards for safety
                  and effectiveness.
                </p>
              </div>
            </div>

            <div className="about-point">
              <FaCheckCircle className="about-icon" />
              <div>
                <h4>Innovative Solutions for Every Need</h4>
                <p>
                  Our solutions are tailored to meet unique customer needs, using
                  advanced methods to extend shelf life while maintaining product
                  quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
