import React, { useState, useEffect } from "react";
import Loader from "./Components/Loader/Loader";
import NavBar from "./Components/NavBar/NavBar";
import Hero from "./Components/Hero/Hero";
import About from "./Components/About/About";
import Services from "./Components/Services/Services";
import Products from "./Components/Products/Products";
import Testimonials from "./Components/Testimonials/Testimonials";
import Contact from "./Components/Contact/Contact";
import Map from "./Components/Map/Map";
import Footer from "./Components/Footer/Footer";
import BackToTop from "./Components/BackToTop/BackToTop";

import AOS from "aos";
import "aos/dist/aos.css";

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-in-out",
      once: true,
      offset: 0,
      mirror: false,
    });

    // refresh AOS to prevent layout shift
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <NavBar />
      <Hero />

      {/* 🔹 Smooth fade-up */}
      <div data-aos="fade-up">
        <About />
      </div>

      {/* 🔹 Slide from left */}
      <div data-aos="fade-up">
        <Services />
      </div>

      {/* 🔹 Zoom-in effect */}
      <div data-aos="fade-up">
        <Products />
      </div>

      {/* 🔹 Fade-up with slight delay */}
      <div data-aos="fade-up">
        <Testimonials />
      </div>

      {/* 🔹 Flip animation */}
      <div data-aos="fade-up">
        <Contact />
      </div>

      {/* 🔹 Slide from bottom */}
      <div data-aos="fade-up">
        <Map />
      </div>

      {/* 🔹 Fade from bottom slowly */}
      <div data-aos="fade-up">
        <Footer />
      </div>

      <BackToTop />
    </>
  );
};

export default App;
