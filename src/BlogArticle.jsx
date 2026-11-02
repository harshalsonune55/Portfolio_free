
import React from "react";
import { useParams, Link } from "react-router-dom";
import "./App.css";

const articleData = {
  "full-stack-development": {
    category: "Development",
    date: "November 02, 2026",
    readTime: "8 min read",
    title: "Building Scalable Full-Stack Applications",
    description:
      "Understanding how modern frontend, backend, and database technologies come together to build scalable digital products.",
    image: "/images/blog-fullstack.png",

    sections: [
      {
        heading: "Introduction",
        content:
          "Modern applications require more than just an attractive interface. They need reliable architecture, efficient data management, and scalable backend infrastructure. Full-stack development brings all these elements together."
      },
      {
        heading: "Understanding the Full-Stack Architecture",
        content:
          "A full-stack application typically consists of three major layers: frontend, backend, and database. Each layer has its own responsibilities, but they work together to deliver a seamless user experience."
      },
      {
        heading: "Building the Frontend with React",
        content:
          "React allows developers to create reusable components and interactive user interfaces. Component-based architecture makes applications easier to maintain and scale."
      },
      {
        heading: "Developing the Backend",
        content:
          "Node.js and Express provide a powerful environment for building APIs, handling authentication, processing requests, and connecting frontend applications with databases."
      },
      {
        heading: "Database Architecture",
        content:
          "Choosing the right database is essential. MongoDB offers flexibility for document-based data, while relational databases such as PostgreSQL provide structured data management and powerful relationships."
      },
      {
        heading: "Conclusion",
        content:
          "Building scalable applications requires thoughtful architecture, clean code, efficient databases, and continuous optimization. The goal is to create software that can evolve alongside its users."
      }
    ]
  },

  "ai-real-world-applications": {
    category: "Artificial Intelligence",
    date: "November 02, 2026",
    readTime: "10 min read",
    title: "Integrating AI into Real-World Applications",
    description:
      "How AI, machine learning, and intelligent automation are changing modern software.",
    image: "/images/blog-ai.png",
    sections: [
      {
        heading: "Introduction",
        content:
          "Artificial intelligence is becoming an important part of modern software engineering, enabling applications to understand information and automate complex tasks."
      },
      {
        heading: "AI APIs and LLMs",
        content:
          "Large language models and AI APIs allow developers to introduce conversational interfaces, intelligent search, summarization, and content generation into applications."
      },
      {
        heading: "Machine Learning in Applications",
        content:
          "Machine learning models can analyze data, identify patterns, and make predictions that support intelligent decision-making."
      },
      {
        heading: "Building AI-Powered Products",
        content:
          "Successful AI applications require thoughtful integration, reliable backend systems, data management, and careful evaluation of model outputs."
      },
      {
        heading: "Conclusion",
        content:
          "AI becomes most useful when it solves a genuine problem and integrates naturally into an existing workflow."
      }
    ]
  },

  "devops-workflow": {
    category: "DevOps",
    date: "November 02, 2026",
    readTime: "7 min read",
    title: "A Practical DevOps Workflow for Developers",
    description:
      "Understanding Docker, CI/CD, automation, and cloud infrastructure.",
    image: "/images/blog-devops.png",
    sections: [
      {
        heading: "Introduction",
        content:
          "Modern software development doesn't end when the code is written. Applications must be tested, deployed, monitored, and maintained."
      },
      {
        heading: "Why DevOps Matters",
        content:
          "DevOps improves collaboration between development and operations through automation, continuous integration, and reliable delivery practices."
      },
      {
        heading: "Containerization with Docker",
        content:
          "Docker packages applications and their dependencies into containers, helping maintain consistent environments across development and production."
      },
      {
        heading: "CI/CD Pipelines",
        content:
          "Continuous integration and continuous delivery automate testing, building, and deployment. Tools like GitHub Actions make these workflows easier to implement."
      },
      {
        heading: "Conclusion",
        content:
          "A good DevOps workflow makes software delivery more predictable, repeatable, and efficient."
      }
    ]
  }
};

function BlogArticle() {
  const { slug } = useParams();
  const article = articleData[slug];

  if (!article) {
    return (
      <div className="article-not-found">
        <h1>Article Not Found</h1>
        <Link to="/#blog">Back to Blog →</Link>
      </div>
    );
  }

  return (
    <main className="article-page">

      <nav className="article-navbar">
        <Link to="/#home" className="logo">
          Harshal<span>.S</span>
        </Link>

        <Link to="/#blog" className="article-back">
          ← Back to Blog
        </Link>
      </nav>

      <header className="article-header">

        <span className="article-category">
          {article.category}
        </span>

        <h1>{article.title}</h1>

        <p>{article.description}</p>

        <div className="article-meta">
          <span>By Harshal S.</span>
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </div>

      </header>

      <div className="article-cover">
        <img src={article.image} alt={article.title} />
      </div>

      <div className="article-layout">

        <aside className="article-toc">
          <h3>In this article</h3>

          {article.sections.map((section, index) => (
            <a
              href={`#section-${index}`}
              key={index}
            >
              {section.heading}
            </a>
          ))}
        </aside>

        <article className="article-content">

          {article.sections.map((section, index) => (
            <section
              id={`section-${index}`}
              key={index}
              className="article-content-section"
            >
              <h2>{section.heading}</h2>
              <p>{section.content}</p>
            </section>
          ))}

          <div className="article-footer">
            <p>Thanks for reading!</p>
            <Link to="/#blog">Explore more articles →</Link>
          </div>

        </article>

      </div>

    </main>
  );
}

export default BlogArticle;
