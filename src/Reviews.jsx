
import React from "react";
import "./App.css";

const reviews = [
  {
    type: "text",
    name: "Alex Morgan",
    role: "Startup Founder",
    company: "TechVision",
    review:
      "Harshal transformed our ideas into a functional digital product. His problem-solving approach and technical understanding made the entire process smooth."
  },
  {
    type: "image",
    name: "Daniel Wilson",
    role: "Project Collaborator",
    company: "Digital Labs",
    image: "/reviews/client-1.jpg"
  },
  {
    type: "text",
    name: "Sarah Johnson",
    role: "Product Lead",
    company: "InnovateX",
    review:
      "His ability to combine creative thinking with engineering is impressive. He consistently finds practical solutions to complex challenges."
  },
  {
    type: "text",
    name: "Ryan Carter",
    role: "Business Owner",
    company: "NextGen",
    review:
      "Working with Harshal was a great experience. He delivered a reliable solution with clean architecture and attention to detail."
  },
  {
    type: "image",
    name: "Emily Davis",
    role: "Creative Collaborator",
    company: "Design Studio",
    image: "/reviews/client-2.jpg"
  },
  {
    type: "text",
    name: "Michael Brown",
    role: "Project Manager",
    company: "Digital Works",
    review:
      "A dedicated developer with a strong understanding of frontend, backend, and modern technologies. Great attention to the overall product."
  },
  {
    type: "image",
    name: "Chris Taylor",
    role: "Development Partner",
    company: "Tech Studio",
    image: "/reviews/client-3.jpg"
  }
];

function Reviews() {
  const duplicatedReviews = [...reviews, ...reviews];

  return (
    <section className="reviews-section animate-section" id="reviews">

      <div className="reviews-header">
        <h2>Client Reviews</h2>

        <p>
          The best measure of meaningful work is the experience
          of the people behind it. Here's what collaborators
          and clients have to say about working together.
        </p>
      </div>

      <div className="reviews-slider">

        <div className="reviews-track">

          {duplicatedReviews.map((item, index) => (

            <article
              className={`review-card ${
                item.type === "image" ? "review-image-card" : ""
              }`}
              key={`${item.name}-${index}`}
            >

              {item.type === "text" ? (
                <>
                  <span className="quote-mark">“</span>

                  <p className="review-text">
                    {item.review}
                  </p>

                  <div className="review-author">
                    <div className="author-avatar">
                      {item.name.split(" ").map(n => n[0]).join("")}
                    </div>

                    <div>
                      <h4>{item.name}</h4>
                      <span>
                        {item.role} @ {item.company}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="review-portrait"
                    loading="lazy"
                  />

                  <div className="portrait-overlay"></div>

                  <div className="portrait-author">
                    <div className="portrait-avatar">
                      {item.name.split(" ").map(n => n[0]).join("")}
                    </div>

                    <div>
                      <h4>{item.name}</h4>
                      <span>
                        {item.role} @ {item.company}
                      </span>
                    </div>
                  </div>
                </>
              )}

            </article>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Reviews;
