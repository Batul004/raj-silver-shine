import React from "react";
import about from "../assets/about.jpg";

const About = () => {
  return (
    <section id="about" className="py-5 bg-dark text-white">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-6" data-aos="fade-right">
            <h2 className="fw-bold">About Raj Silver Shine</h2>
            <p className="mt-3">
              We provide premium glass & aluminium solutions for modern homes,
              offices, and commercial projects.
            </p>

            <a href="#contact" className="btn btn-info mt-3">
              Contact Now
            </a>
          </div>

          <div className="col-md-6 text-center" data-aos="fade-left">
            <img src={about} alt="about" className="img-fluid rounded shadow" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
