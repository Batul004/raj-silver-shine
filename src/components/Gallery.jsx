import React from "react";

import glass1 from "../assets/glass1.jpg";
import glass2 from "../assets/glass2.jpg";
import glass3 from "../assets/glass3.jpg";
import glass4 from "../assets/glass4.jpg";
import glass5 from "../assets/glass5.jpg";
import glass6 from "../assets/glass6.jpg";
import glass7 from "../assets/glass7.jpg";
import glass8 from "../assets/glass8.jpg";
import glass9 from "../assets/glass9.jpg";
import glass10 from "../assets/glass10.jpg";


const Gallery = () => {
  // ✅ Put all images here (add more anytime)
  const images = [
    glass1,
    glass2,
    glass3,
    glass4,
    glass5,
    glass6,
    glass7,
    glass8,
    glass9,
    glass10,
    
  ];

  // ✅ Images per slide
  const imagesPerSlide = 4;

  // ✅ Create slides dynamically
  const slides = [];
  for (let i = 0; i < images.length; i += imagesPerSlide) {
    slides.push(images.slice(i, i + imagesPerSlide));
  }

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">
          Our Work Gallery
        </h2>

        {/* ✅ Carousel */}
        <div
          id="galleryCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">

            {/* ✅ Slides */}
            {slides.map((group, index) => (
              <div
                key={index}
                className={`carousel-item ${index === 0 ? "active" : ""}`}
              >
                <div className="row g-3 justify-content-center">

                  {group.map((img, i) => (
                    <div className="col-md-3 col-sm-6 col-12" key={i}>
                      <div className="gallery-box">

                        {/* ✅ Full Image Display */}
                        <img
                          src={img}
                          alt="gallery"
                          className="gallery-img"
                          style={{
                            width: "100%",
                            height: "220px",
                            objectFit: "contain", // ✅ FULL IMAGE
                            background: "#fff",
                            borderRadius: "12px",
                          }}
                        />

                      </div>
                    </div>
                  ))}

                </div>
              </div>
            ))}

          </div>

          {/* ✅ Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#galleryCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#galleryCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
