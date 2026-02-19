import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="contact-banner">
        <div className="cb-overlay"></div>
        <div className="cb-content">
          <h1>Contact and Support</h1>
          <p>We are here to help you choose the best colours for your home</p>
        </div>
      </section>

      <section className="contact-grid">
        <div className="contact-card">
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-card">
          <h3>Email</h3>
          <p>tbandits23@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>Address</h3>
          <p>GURUGRAM, India</p>
        </div>
      </section>

      <section className="form-section">
        <h2>Send Us a Message</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" />
          <textarea placeholder="Your Message" rows="5" required></textarea>

          <button type="submit">Submit</button>
        </form>

        {submitted && <p className="success-msg">Thank you. We received your message.</p>}
      </section>

      <section className="map-section">
        <iframe
          src="https://maps.google.com/maps?q=Delhi&t=&z=11&ie=UTF8&iwloc=&output=embed"
          loading="lazy"
          title="Google map"
        ></iframe>
      </section>
    </>
  );
};

export default Contact;
