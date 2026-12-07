import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./App.css";

const policySections = [
  {
    heading: "1. Introduction",
    paragraphs: [
      "Welcome to Harshal S. — Software Solution & 3D Agency (accessible at slotuae.com). We are committed to protecting your privacy and handling your personal and project information with transparency and care.",
      "This Privacy Policy explains what information we collect, how we use and safeguard it, and what rights you have when you visit our website or engage us for Software Development, 3D Art and Modeling, or Blender and Animation services.",
    ],
  },
  {
    heading: "2. Information We Collect",
    paragraphs: [
      "When you submit a project inquiry, request a quote, or contact us via our website form, email, or WhatsApp, we may collect personal and business details including your full name, email address, phone number, WhatsApp number, selected service or project type, estimated budget, and project description.",
      "If you collaborate with us on a project, we may also receive project-related materials you voluntarily share—such as software specifications, design references, brand guidelines, 3D reference images, CAD/mesh files, textures, or Blender (.blend) assets.",
      "Like most websites, our hosting and infrastructure providers may automatically record basic technical data such as browser type, device type, referring URL, and IP address for security and performance monitoring.",
    ],
  },
  {
    heading: "3. How We Use Your Information",
    paragraphs: [
      "We use the information we collect solely to operate our agency and deliver high-quality work to our clients. Specifically, we use your data to:",
    ],
    list: [
      "Review project inquiries, prepare proposals, and provide estimates for Software Development, 3D Art and Modeling, and Blender and Animation.",
      "Communicate with you regarding project milestones, revisions, technical support, and billing.",
      "Deliver custom software applications, 3D models, renders, and animations tailored to your requirements.",
      "Maintain the security, reliability, and performance of our website and communication channels.",
      "Comply with applicable legal, tax, and contractual obligations.",
    ],
  },
  {
    heading: "4. Client Assets, Code & 3D Files Confidentiality",
    paragraphs: [
      "We treat all client-provided briefs, source code, repositories, API credentials, 3D models, textures, and Blender animation files as strictly confidential.",
      "We do not sell, rent, or distribute your proprietary files or project ideas to third parties. Completed work is only featured in our portfolio or social channels with your explicit permission or in accordance with our project agreement.",
    ],
  },
  {
    heading: "5. Third-Party Services & Data Sharing",
    paragraphs: [
      "We do not sell your personal information. We only share data with trusted third-party tools strictly necessary to run our business—for example, form submission processing (such as Google Apps Script), email and messaging providers (such as WhatsApp), and cloud hosting services.",
      "These providers process your data only as needed to perform their services for us and are expected to maintain appropriate security standards.",
    ],
  },
  {
    heading: "6. Data Retention & Security",
    paragraphs: [
      "We implement reasonable technical and organizational safeguards to protect your personal information and project files against unauthorized access, loss, or misuse. However, no method of electronic transmission or storage is 100% secure.",
      "We retain inquiry and project records only for as long as necessary to fulfill the purposes outlined in this policy, maintain ongoing client support, or satisfy legal and accounting requirements.",
    ],
  },
  {
    heading: "7. Cookies & Essential Storage",
    paragraphs: [
      "Our website aims to keep tracking minimal. Essential browser storage or cookies may be used to ensure smooth navigation and website functionality. You can control or clear cookies at any time through your browser settings.",
    ],
  },
  {
    heading: "8. Your Privacy Rights",
    paragraphs: [
      "Depending on your location, you may have the right to request access to the personal data we hold about you, ask for corrections to inaccurate details, request deletion of your personal information, or withdraw consent for future communications.",
      "To exercise any of these rights, please reach out to us using the contact details below.",
    ],
  },
  {
    heading: "9. Updates to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our services, legal requirements, or data practices. Any updates will be posted on this page with an updated effective date.",
    ],
  },
  {
    heading: "10. Contact Us",
    paragraphs: [
      "If you have any questions about this Privacy Policy or how your data is handled, please contact Harshal S. — Software Solution & 3D Agency:",
    ],
    list: [
      "Website: slotuae.com",
      "Phone / WhatsApp: +91 8459602236",
      "Email: harshalsonune55@gmail.com",
    ],
  },
];

function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="article-page">
      <nav className="article-navbar">
        <Link to="/" className="logo">
          Harshal<span>.S</span>
        </Link>

        <Link to="/" className="article-back">
          ← Back to Home
        </Link>
      </nav>

      <header className="article-header">
        <span className="article-category">Legal &amp; Privacy</span>

        <h1>Privacy Policy</h1>

        <p>
          How Harshal S. — Software Solution &amp; 3D Agency collects, uses,
          and protects your information across our Software Development, 3D Art
          &amp; Modeling, and Blender &amp; Animation services.
        </p>

        <div className="article-meta">
          <span>Harshal S. Agency</span>
          <span>Effective Date: December 07, 2026</span>
          <span>slotuae.com</span>
        </div>
      </header>

      <div className="article-layout">
        <aside className="article-toc">
          <h3>Contents</h3>

          {policySections.map((section, index) => (
            <a href={`#policy-section-${index}`} key={index}>
              {section.heading}
            </a>
          ))}
        </aside>

        <article className="article-content">
          {policySections.map((section, index) => (
            <section
              id={`policy-section-${index}`}
              key={index}
              className="article-content-section"
            >
              <h2>{section.heading}</h2>

              {section.paragraphs.map((paragraph, pIndex) => (
                <p key={pIndex}>{paragraph}</p>
              ))}

              {section.list && (
                <ul className="policy-list">
                  {section.list.map((item, lIndex) => (
                    <li key={lIndex}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="article-footer">
            <p>Have a project idea or privacy question?</p>
            <Link to="/">Return to Portfolio →</Link>
          </div>
        </article>
      </div>
    </main>
  );
}

export default PrivacyPolicy;
