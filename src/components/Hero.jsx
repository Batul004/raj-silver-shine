import React from "react";
import heroVideo from "../assets/hero-video.mp4"; // put your video inside assets

const Hero = () => {
  return (
    <section id="home" className="hero">

      {/* ✅ Background Video */}
      <video className="hero-video" autoPlay loop muted playsInline>
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* ✅ Overlay */}
      <div className="hero-overlay"></div>

      {/* ✅ Hero Content */}
      <div className="hero-content">
        <h1 className="hero-title">Raj Silver Shine</h1>

        <h3 className="hero-subtitle ">
          Glass & Aluminium Experts
        </h3>

        <p className="hero-desc">
          Premium Glass, Aluminium Sections, Sliding Doors, Windows &
          Modern Facade Solutions.
        </p>

        <a href="#contact" className="btn btn-primary px-4 py-2 mt-3">
          Get Quote Now
        </a>
      </div>

    </section>
  );
};

export default Hero;
