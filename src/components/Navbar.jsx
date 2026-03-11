import React from "react";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark px-4 sticky-top">
      <a className="navbar-brand fw-bold text-info" href="#home">
        Raj Silver Shine
      </a>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#menu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="menu">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <a className="nav-link" href="#services">
              Services
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#products">
              Deals In
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#projects">
              Gallery
            </a>
          </li>

          <li className="nav-item">
            <a className="nav-link" href="#contact">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
