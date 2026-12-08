
import React, { useState } from "react";
import { Link } from "react-router-dom";
import ContactModal from "./ContactModal";
import "./App.css";
import { trackMetaEvent } from "./metaPixel";

function Footer({ onContactClick }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
  const email = "harshalsonune55@gmial.com";

  const links = {
    github: "https://github.com/harshalsonune55",
    linkedin: "https://www.linkedin.com/in/harshalsonune/",
    x: "https://x.com/Harshal_Sonune7",
  };

  return (
    <footer className="footer-section" id="contact">

      <div className="footer-main">

        {/* Left CTA */}
        <div className="footer-cta">
          <h2>
            Have any project
            <br />
            idea in your mind?
          </h2>

          <button
  className="footer-button"
  onClick={() => setIsModalOpen(true)}
>
  Let's work together <span>→</span>
</button>

          {/* Social Icons */}
          <div className="footer-socials">
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>

            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin"></i>
            </a>

            <a href={links.x} target="_blank" rel="noopener noreferrer" aria-label="X">
              <i className="fa-brands fa-x-twitter"></i>
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className="footer-right">

          <a
            href={`mailto:${email}`}
            className="footer-email"
            onClick={() => trackMetaEvent("Contact")}
          >
            {email} <span><i className="fa-solid fa-link"></i></span>
          </a>

          <div className="footer-links">

            {/* Main Pages */}
            <div className="footer-column">
              <span className="footer-label">Main Pages</span>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#reviews">Reviews</a>
            </div>

            {/* Explore More */}
            <div className="footer-column">
              <span className="footer-label">Explore More</span>
              <a href="#services">Services</a>
              <a href="#blog">Blog</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </div>

            {/* Connect */}
            <div className="footer-column">
              <span className="footer-label">Connect</span>
              <a
                href={`mailto:${email}`}
                onClick={() => trackMetaEvent("Contact")}
              >
                Email Me <i className="fa-solid fa-link"></i>
              </a>
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <i className="fa-solid fa-link"></i></a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <i className="fa-solid fa-link"></i></a>
              <a href={links.x} target="_blank" rel="noopener noreferrer">X (Twitter) <i className="fa-solid fa-link"></i></a>
            </div>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <span>Designed & Developed by Harshal S.</span>

        <span>
          © {new Date().getFullYear()} Harshal S. All Rights Reserved.
        </span>

        <a href="#home">Back to Top ↑</a>
      </div>

      {/* Giant Name */}
      <div className="footer-brand">
        Harshal S.
      </div>
<ContactModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
/>
    </footer>
  );
}

export default Footer;
