import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-title">
        <h5>Get In Touch</h5>
        <h2>Contact Me</h2>
      </div>

      <div className="container contact-container">
        <div className="contact-options">
          <article className="contact-option">
            <MdOutlineEmail className="contact-option-icon" />
            <h4>Email</h4>
            <h5>ahmedbadr004500@gmail.com</h5>
            <a href="mailto:ahmedbadr004500@gmail.com">Send a message</a>
          </article>

          <article className="contact-option">
            <FaWhatsapp className="contact-option-icon" />
            <h4>WhatsApp</h4>
            <h5>01030950177</h5>
            <a href="https://wa.me/201030950177" target="_blank" rel="noreferrer">
              Send a message
            </a>
          </article>

          <article className="contact-option">
            <FaLinkedinIn className="contact-option-icon" />
            <h4>LinkedIn</h4>
            <h5>linkedin.com/in/ahmed-badr-707931242</h5>
            <a href="https://www.linkedin.com/in/ahmed-badr-707931242/" target="_blank" rel="noreferrer">
              Connect
            </a>
          </article>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>
          <input type="text" name="name" placeholder="Your Full Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="7" placeholder="Your Message" required />
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
