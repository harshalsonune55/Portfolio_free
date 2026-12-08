
import React, { useEffect, useState } from "react";
import "./App.css";
import { trackMetaEvent } from "./metaPixel";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz2Rt6PG5jYtZnCiimL78titNqvBr2Vn1C0gog3pHfa-CCWwHt6puSznl08_PqbfRj2/exec";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  whatsapp: "",
  projectType: "",
  budget: "",
  description: "",
};

function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    trackMetaEvent("Contact");

    const handleEscape = (e) => {
      if (e.key === "Escape" && !isSubmitting) onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose, isSubmitting]);

  useEffect(() => {
    if (!isOpen) {
      setFormData(initialFormData);
      setErrors({});
      setIsSubmitted(false);
      setIsSubmitting(false);
      setSubmitError("");
    }
  }, [isOpen]);

  const validateForm = () => {
    const newErrors = {};

    const name = formData.name.trim();
    const email = formData.email.trim();
    const description = formData.description.trim();

    const phoneRegex = /^\+?[0-9\s()-]{7,20}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const nameRegex = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u;

    if (!name) {
      newErrors.name = "Please enter your full name.";
    } else if (name.length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    } else if (!nameRegex.test(name)) {
      newErrors.name = "Please enter a valid name.";
    }

    if (!email) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (formData.phone.trim()) {
      const digits = formData.phone.replace(/\D/g, "");

      if (!phoneRegex.test(formData.phone.trim()) ||
          digits.length < 10 || digits.length > 15) {
        newErrors.phone = "Enter a valid phone number (10–15 digits).";
      }
    }

    if (formData.whatsapp.trim()) {
      const digits = formData.whatsapp.replace(/\D/g, "");

      if (!phoneRegex.test(formData.whatsapp.trim()) ||
          digits.length < 10 || digits.length > 15) {
        newErrors.whatsapp = "Enter a valid WhatsApp number (10–15 digits).";
      }
    }

    if (!formData.projectType) {
      newErrors.projectType = "Please select a project type.";
    }

    if (!description) {
      newErrors.description = "Please describe your project.";
    } else if (description.length < 20) {
      newErrors.description =
        "Please provide at least 20 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || !validateForm()) return;

    setIsSubmitting(true);
    setSubmitError("");

    const submissionData = {
      fullName: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      whatsapp: formData.whatsapp.trim(),
      projectType: formData.projectType,
      budget: formData.budget,
      description: formData.description.trim(),
    };

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(submissionData),
      });

      trackMetaEvent("Lead", {
        content_name: formData.projectType || "Project Inquiry",
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitError(
        "Unable to send your inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="contact-modal-overlay"
      onClick={() => !isSubmitting && onClose()}
    >
      <div
        className={`contact-modal ${isSubmitted ? "thank-you-modal" : ""}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close contact form"
          type="button"
          disabled={isSubmitting}
        >
          ×
        </button>

        {!isSubmitted ? (
          <>
            <div className="modal-header">
              <span className="modal-eyebrow">
                LET'S CREATE SOMETHING
              </span>

              <h2 id="contact-modal-title">
                Have a project
                <br />
                in mind?
              </h2>

              <p>
                Tell me about your idea. Let's turn it
                into something meaningful.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span className="field-error" id="name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <span className="field-error" id="email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-phone">
                    Phone Number <span>(Optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <span className="field-error" id="phone-error">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-whatsapp">
                    WhatsApp Number <span>(Optional)</span>
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    name="whatsapp"
                    placeholder="+91 98765 43210"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    aria-invalid={!!errors.whatsapp}
                    aria-describedby={errors.whatsapp ? "whatsapp-error" : undefined}
                  />
                  {errors.whatsapp && (
                    <span className="field-error" id="whatsapp-error">
                      {errors.whatsapp}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="project-type">Project Type *</label>
                  <select
                    id="project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    aria-invalid={!!errors.projectType}
                  >
                    <option value="">Select project type</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Full-Stack Development">
                      Full-Stack Development
                    </option>
                    <option value="AI & Machine Learning">
                      AI & Machine Learning
                    </option>
                    <option value="Backend Development">
                      Backend Development
                    </option>
                    <option value="Database Engineering">
                      Database Engineering
                    </option>
                    <option value="Cloud & DevOps">Cloud & DevOps</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.projectType && (
                    <span className="field-error">
                      {errors.projectType}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="project-budget">
                    Estimated Budget
                  </label>
                  <select
                    id="project-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select budget</option>
                    <option value="Under $100">Under $100</option>
                    <option value="$100 - $500">$100 - $500</option>
                    <option value="$500 - $1000">$500 - $1000</option>
                    <option value="$1000 - $5000">$1000 - $5000</option>
                    <option value="$5000+">$5000+</option>
                    <option value="Let's discuss">Let's discuss</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="project-description">
                  Tell me about your project *
                </label>
                <textarea
                  id="project-description"
                  name="description"
                  placeholder="Describe your idea, goals, requirements, or anything else..."
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  aria-invalid={!!errors.description}
                  aria-describedby={
                    errors.description ? "description-error" : undefined
                  }
                />
                {errors.description && (
                  <span className="field-error" id="description-error">
                    {errors.description}
                  </span>
                )}
              </div>

              {submitError && (
                <p className="form-error" role="alert">
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                className="modal-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending..." : "Send Project Inquiry"}
                {!isSubmitting && <span>↗</span>}
              </button>

              <p className="modal-note">
                I'll get back to you as soon as possible.
              </p>
            </form>
          </>
        ) : (
          <div className="thank-you-content">
            <div className="thank-you-icon">
              <i className="fa-solid fa-check"></i>
            </div>

            <span className="modal-eyebrow">MESSAGE RECEIVED</span>

            <h2 id="contact-modal-title">
              Thank you!
              <br />
              Let's make it happen.
            </h2>

            <p>
              Your inquiry has been sent. I appreciate you reaching out
              and look forward to discussing your project.
            </p>

            <button
              type="button"
              className="modal-submit"
              onClick={onClose}
            >
              Back to Website <span>↗</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ContactModal;
