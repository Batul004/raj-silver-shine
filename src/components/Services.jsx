import React from "react";
import glass from "../assets/glass.jpg";
import aluminium from "../assets/aluminium.jpg";
import door from "../assets/door.jpg";
import window from "../assets/window.jpg";

const Services = () => {
  const services = [
    { img: glass, title: "Glass Work", desc: "Decorative & toughened glass fitting." },
    { img: aluminium, title: "Aluminium Sections", desc: "Premium aluminium fabrication." },
    { img: door, title: "Door Fittings", desc: "Modern sliding doors solutions." },
    { img: window, title: "System Windows", desc: "High quality system installation." },
  ];

  return (
    <section id="services" className="container py-5">
      <h2 className="text-center fw-bold mb-4">Our Services</h2>

      <div className="row g-4">
        {services.map((item, index) => (
          <div className="col-md-3" key={index}>
            <div className="card shadow h-100">
              <img src={item.img} className="card-img-top service-img" alt="" />
              <div className="card-body text-center">
                <h5 className="fw-bold">{item.title}</h5>
                <p className="text-muted">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
