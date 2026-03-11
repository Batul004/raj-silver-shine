import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4" data-aos="fade-up">
          Contact Us
        </h2>

        <div className="row g-0 shadow rounded overflow-hidden">

          {/* ✅ CONTACT INFO BOX */}
          <div className="col-md-6 p-4 bg-light" data-aos="fade-right">
            <h3 className="fw-bold text-dark">Raj Silver Shine</h3>
            <h5 className="text-info fw-bold">Glass & Aluminium Works</h5>

            <p className="mt-3">
              <b>Deals In:</b> Glass | Aluminium | Doors | Windows
            </p>

            <p>
              <b>Address:</b> Gautam Chowk, Talav Road,  
              Khamgaon – 444303
            </p>

            <p>
              <b>Owner:</b> Taher Abde Ali Taskeen
            </p>

            {/* ✅ SOCIAL BUTTONS */}
            <div className="mt-4 d-flex flex-wrap gap-2">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/rajsilvershine"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-warning"
              >
                <i className="bi bi-instagram"></i> Instagram
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/917020216957"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-success"
              >
                <i className="bi bi-whatsapp"></i> WhatsApp
              </a>

              {/* Email */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rsilvershine@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-danger"
              >
                <i className="bi bi-envelope-fill"></i> Mail Us
              </a>
            </div>
          </div>

          {/* ✅ GOOGLE MAP */}
          <div className="col-md-6" data-aos="fade-left">
            <iframe
              title="Raj Silver Shine Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.604632875907!2d76.589727!3d20.7156478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd751a9acf10d51%3A0xd81f1b90542c48ca!2sRaj%20Silver%20Shine%20Glass%20and%20Glazing!5e0!3m2!1sen!2sin!4v2026"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
