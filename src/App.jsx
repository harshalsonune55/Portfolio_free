
import React, { useEffect, useRef, useState } from "react";
import "./App.css";
import ContactModal from "./ContactModal";
import Reviews from "./Reviews.jsx";
import FAQ from "./FAQ.jsx";
import Blog from "./Blog.jsx";
import Footer from "./Footer.jsx";
import ScrambleText from "./ScrambleText";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import BlogArticle from "./BlogArticle";
import PrivacyPolicy from "./PrivacyPolicy";
import { trackMetaEvent } from "./metaPixel";

const validatePhone = (phone) => {
  if (!phone.trim()) return true;

  const digits = phone.replace(/\D/g, "");

  return (
    /^\+?[0-9\s()-]+$/.test(phone) &&
    digits.length >= 10 &&
    digits.length <= 15
  );
};

function Portfolio() {
const [isContactOpen, setIsContactOpen] = useState(false);
  // Website-wide scroll animations
  useEffect(() => {
    const elements = document.querySelectorAll(
      "section, .project-card, .service-row, .blog-card, .faq-item, .footer-main"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Harshal<span>.S</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#blog">Blog</a>
        </div>

        <button
  className="contact-btn"
  onClick={() => setIsContactOpen(true)}
>
  Contact <span>→</span>
</button>

        <button className="mobile-menu" aria-label="Open menu">
          ☰
        </button>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1 className="hero-title">Harshal S.</h1>

          <div className="hero-image">
            <img src="/profile.jpeg" alt="Harshal" />
          </div>
        </div>
      </section>

      {/* Information */}
      <section className="info-section">
        <div className="info-item">
          <p>Software Engineer</p>
          <p>& Digital Creator</p>
        </div>

        <div className="info-item location">
          <p>Based in</p>
          <p>Roorkee, Uttarakhand, India</p>
        </div>

        <div className="info-item availability">
          <p>Working</p>
          <p>Globally</p>
        </div>
      </section>

      {/* Introduction */}
      {/* Introduction */}
<section className="intro" id="about">
  <h2>
    <ScrambleText
      text={`[An Engineer driven by ideas,
transforming complex problems into
powerful digital experiences through
code, creativity, and innovation.]`}
      speed={35}
    />
  </h2>
</section>

      {/* Selected Works */}
      <section className="works-section" id="projects">
        <div className="works-header">
          <h2>Selected Works</h2>
          <p>
            Explore a curated collection of my projects, combining
            software engineering, creativity, and innovation.
            Each project represents a unique idea transformed
            into a practical digital solution.
          </p>
        </div>

        <div className="projects-grid">
          <article className="project-card">
            <div className="project-image">
              <img src="/projects/watchoo.png" alt="Watchoo Project" />
            </div>
            <div className="project-details">
              <h3>Watchoo</h3>
              <p>React | Node.js | WebRTC | Socket.io</p>
            </div>
          </article>

          <article className="project-card second-project">
            <div className="project-image">
              <img src="/projects/greenhouse.png" alt="Greenhouse Monitoring" />
            </div>
            <div className="project-details">
              <h3>Smart Greenhouse</h3>
              <p>IoT | ESP32 | LoRa | Embedded Systems</p>
            </div>
          </article>

          <article className="project-card">
            <div className="project-image">
              <img src="/projects/ecommerce.png" alt="E-commerce Application" />
            </div>
            <div className="project-details">
              <h3>E-Commerce Platform</h3>
              <p>React | Redux | Node.js | Stripe</p>
            </div>
          </article>

          <article className="project-card second-project">
            <div className="project-image">
              <img src="/projects/url-defender.png" alt="AI URL Defender" />
            </div>
            <div className="project-details">
              <h3>Local ML URL Defender</h3>
              <p>Python | Machine Learning | Chrome Extension</p>
            </div>
          </article>
        </div>
      </section>

      {/* Best Services */}
      <section className="services-section" id="services">
        <div className="services-header">
          <h2>Best Services</h2>
          <p>
            I provide end-to-end software engineering solutions,
            helping ideas evolve into scalable, intelligent, and
            reliable digital products. From development to deployment,
            I turn complex challenges into meaningful solutions.
          </p>
        </div>

        <div className="services-list">
          <div className="service-row">
            <span className="service-number">[01]</span>
            <div className="service-content">
              <h3>Full-Stack Development</h3>
              <p>
                Building modern, responsive, and scalable web
                applications. From intuitive frontend experiences
                to powerful backend systems, I handle the complete
                development lifecycle.
              </p>
            </div>
            <div className="service-images">
              <img src="/services/frontend.png" alt="Frontend Development" />
              <img src="/services/backend.png" alt="Backend Development" />
              <img src="/services/fullstack.png" alt="Full Stack Development" />
            </div>
          </div>

          <div className="service-row">
            <span className="service-number">[02]</span>
            <div className="service-content">
              <h3>AI & Machine Learning</h3>
              <p>
                Developing intelligent solutions using machine
                learning, AI integrations, automation, and data-driven
                algorithms to solve real-world problems.
              </p>
            </div>
            <div className="service-images">
              <img src="/services/ai.png" alt="Artificial Intelligence" />
              <img src="/services/ml.png" alt="Machine Learning" />
              <img src="/services/automation.png" alt="AI Automation" />
            </div>
          </div>

          <div className="service-row">
            <span className="service-number">[03]</span>
            <div className="service-content">
              <h3>Backend & Database Engineering</h3>
              <p>
                Designing secure APIs, efficient database architectures,
                authentication systems, and high-performance backend
                infrastructures built to scale.
              </p>
            </div>
            <div className="service-images">
              <img src="/services/api.png" alt="API Development" />
              <img src="/services/database.png" alt="Database Engineering" />
              <img src="/services/server.png" alt="Backend Systems" />
            </div>
          </div>

          <div className="service-row">
            <span className="service-number">[04]</span>
            <div className="service-content">
              <h3>Cloud & DevOps</h3>
              <p>
                Streamlining deployment and infrastructure through
                cloud technologies, Docker, CI/CD pipelines, and
                automation for reliable software delivery.
              </p>
            </div>
            <div className="service-images">
              <img src="/services/cloud.png" alt="Cloud Computing" />
              <img src="/services/docker.png" alt="Docker and DevOps" />
              <img src="/services/deployment.png" alt="Deployment" />
            </div>
          </div>
        </div>
      </section>

      {/* Client Reviews */}
      <Reviews />

      {/* FAQ */}
      <FAQ />

      {/* Blog */}
      <Blog />

      {/* Footer */}
      <Footer />
<ContactModal
  isOpen={isContactOpen}
  onClose={() => setIsContactOpen(false)}
/>
    </main>
  );
}
function RoutePixelTracker() {
  const location = useLocation();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    trackMetaEvent("PageView");
  }, [location.pathname, location.search]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <RoutePixelTracker />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
