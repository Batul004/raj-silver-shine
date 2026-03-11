import React from "react";

const Products = () => {
  return (
    <section id="products" className="products text-center py-5 bg-light">
      <h2 className="fw-bold mb-4">Deals In</h2>

      <div className="d-flex justify-content-center flex-wrap gap-3">
        {[
          "Different Types of Glass",
          "Aluminium Sections",
          "Door & Window Fittings",
          "Sliding Windows & Doors",
          "System Windows",
        ].map((item, i) => (
          <span key={i} className="badge text-dark p-3 fs-6 rounded-pill">
            ✔ {item}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Products;
