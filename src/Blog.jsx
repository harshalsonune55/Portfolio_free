
import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

const articles = [
  {
    slug: "full-stack-development",
    date: "November 02, 2026",
    readTime: "8 min read",
    category: "Development",
    title: "Building Scalable Full-Stack Applications",
    description:
      "A practical look at designing, developing, and deploying modern web applications using React, Node.js, and scalable database architectures.",
    image: "/images/blog-fullstack.png"
  },
  {
    slug: "ai-real-world-applications",
    date: "November 02, 2026",
    readTime: "10 min read",
    category: "Artificial Intelligence",
    title: "Integrating AI into Real-World Applications",
    description:
      "Explore how LLMs, APIs, machine learning, and intelligent automation can transform everyday software into smarter solutions.",
    image: "/images/blog-ai.png"
  },
  {
    slug: "devops-workflow",
    date: "November 02, 2026",
    readTime: "7 min read",
    category: "DevOps",
    title: "A Practical DevOps Workflow for Developers",
    description:
      "Learn how Docker, CI/CD pipelines, GitHub Actions, and cloud infrastructure simplify modern software deployment.",
    image: "/images/blog-devops.png"
  }
];

function Blog() {
  return (
    <section className="blog-section" id="blog">

      <div className="blog-header">
        <h2>Blog & Articles</h2>
        <p>
          Insights, learnings, and deep dives into software
          development, AI, system design, and real-world
          project experiences.
        </p>
      </div>

      <div className="blog-grid">

        {articles.map((article) => (
          <article className="blog-card" key={article.slug}>

            <Link
              to={`/blog/${article.slug}`}
              className="blog-image"
            >
              <img
                src={article.image}
                alt={article.title}
                loading="lazy"
              />
            </Link>

            <div className="blog-content">

              <div className="blog-meta">
                <span>{article.date}</span>
                <span>|</span>
                <span>{article.readTime}</span>
              </div>

              <span className="blog-category">
                {article.category}
              </span>

              <h3>{article.title}</h3>

              <p>{article.description}</p>

              <Link
                to={`/blog/${article.slug}`}
                className="blog-read"
              >
                Read Article <span>↗</span>
              </Link>

            </div>
          </article>
        ))}

      </div>
    </section>
  );
}

export default Blog;
