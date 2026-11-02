
import React, { useState } from "react";
import "./App.css";

const faqData = [
  {
    question: "What kind of software solutions can you build?",
    answer:
      "I work across full-stack web development, backend engineering, AI/ML integrations, database architecture, automation, and cloud deployment. I can take an idea from initial planning to a fully functional product."
  },
  {
    question: "Can you work with existing projects or codebases?",
    answer:
      "Absolutely! I can work with existing applications, improve their architecture, fix bugs, add new features, optimize performance, and integrate modern technologies into your current systems."
  },
  {
    question: "Do you develop AI-powered applications?",
    answer:
      "Yes. I can integrate AI APIs, build machine learning solutions, develop intelligent automation workflows, and incorporate AI agents into web applications."
  },
  {
    question: "Can you handle both frontend and backend development?",
    answer:
      "Yes. I can handle the complete development lifecycle, including frontend interfaces, backend APIs, authentication, database management, integrations, and deployment."
  },
  {
    question: "How do we get started with a project?",
    answer:
      "Simply reach out through the contact section with your idea, requirements, and expected timeline. We can discuss the scope, technical approach, and next steps together."
  }
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section" id="faq">

      {/* Left Content */}
      <div className="faq-intro">
        <h2>FAQ</h2>

        <p>
          Have questions? I've got the answers.
          This section covers everything you need
          to know about my services, development
          process, and working together.
        </p>
      </div>

      {/* Right Accordion */}
      <div className="faq-list">

        {faqData.map((faq, index) => (
          <div className="faq-item" key={index}>

            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
              aria-expanded={activeIndex === index}
            >
              <span>{faq.question}</span>

              <span className="faq-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            <div
              className={`faq-answer ${
                activeIndex === index ? "open" : ""
              }`}
            >
              <p>{faq.answer}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FAQ;
