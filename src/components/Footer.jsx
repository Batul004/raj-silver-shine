import React from "react";

const Footer = () => {
  return (
    <footer className="footer text-center text-white py-4">
      <div className="container">
        <h5 className="fw-bold mb-1">Raj Silver Shine</h5>

        <p className="mb-2">
          Premium Glass • Aluminium • Doors • Windows Solutions
        </p>

        <small>
          © {new Date().getFullYear()} Raj Silver Shine | All Rights Reserved
        </small>
      </div>
    </footer>
  );
};

export default Footer;
