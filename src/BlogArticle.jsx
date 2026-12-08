
import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./App.css";
import { trackMetaEvent } from "./metaPixel";


const articleData = {
  "full-stack-development": {
    category: "Development",
    date: "November 02, 2026",
    readTime: "12 min read",
    title: "Building Scalable Full-Stack Applications",
    description:
      "A comprehensive guide to designing, developing, and scaling modern web applications using React, Node.js, Express, and modern database technologies.",
    image: "/images/blog-fullstack.png",

    sections: [
      {
        heading: "Introduction",
        content: [
          "The modern digital landscape demands applications that are fast, reliable, secure, and capable of handling increasing numbers of users. From small business websites to complex SaaS platforms, software products must be designed with scalability and maintainability in mind.",
          "Full-stack development brings together frontend development, backend engineering, database management, and infrastructure to create complete software solutions. Rather than treating these areas as isolated components, a full-stack developer understands how they interact and contribute to the overall performance of an application.",
          "Building a successful application is not simply about making something work. It is about creating an architecture that can evolve as requirements change, users increase, and new features are introduced."
        ]
      },
      {
        heading: "Understanding Full-Stack Architecture",
        content: [
          "A typical full-stack application consists of three primary layers: the presentation layer, the application layer, and the data layer. Each layer has a clearly defined responsibility and communicates with the others through structured interfaces.",
          "The presentation layer is responsible for everything users interact with. It includes pages, forms, navigation, responsive layouts, and interactive components. Technologies such as React make it possible to build reusable and dynamic interfaces.",
          "The application layer handles business logic, authentication, authorization, API requests, validation, and communication between different services. Node.js and Express are commonly used to develop this layer.",
          "The data layer stores and manages application information. Depending on the requirements, developers can use relational databases such as PostgreSQL and MySQL or document databases such as MongoDB.",
          "A well-designed architecture keeps these responsibilities separated. This makes individual components easier to test, maintain, replace, and scale independently."
        ]
      },
      {
        heading: "Building the Frontend with React",
        content: [
          "React is a JavaScript library designed for building component-based user interfaces. Instead of developing an entire interface as one large structure, developers divide it into smaller reusable components.",
          "For example, an e-commerce application might contain independent components for navigation, product cards, shopping carts, authentication forms, and checkout pages. Each component can maintain its own responsibilities while communicating with the rest of the application through props and state.",
          "React Hooks such as useState, useEffect, useContext, and useMemo help developers manage state, synchronize side effects, share application data, and optimize rendering.",
          "For larger applications, state management solutions such as Redux Toolkit can provide a predictable way to manage shared data. React Router can handle navigation and nested application routes without requiring a complete page reload.",
          "Frontend performance also deserves attention. Techniques such as lazy loading, code splitting, image optimization, memoization, and efficient API requests help reduce loading times and improve user experience.",
          "A scalable frontend should also follow consistent design patterns, maintain reusable components, and separate application logic from presentation wherever practical."
        ]
      },
      {
        heading: "Backend Development with Node.js and Express",
        content: [
          "The backend acts as the central processing layer of a full-stack application. It receives requests from the frontend, validates incoming information, executes business logic, communicates with databases, and returns appropriate responses.",
          "Node.js provides a JavaScript runtime built on Google's V8 engine. Its asynchronous, event-driven architecture makes it particularly useful for applications that handle many concurrent network requests.",
          "Express.js simplifies backend development by providing routing, middleware, request handling, and API development capabilities. Developers can organize endpoints into independent modules and maintain a clean project structure.",
          "A RESTful API is a common way to connect frontend and backend systems. For example, an application might expose endpoints such as GET /api/products, POST /api/users, PUT /api/profile, and DELETE /api/items/:id.",
          "Authentication is another important responsibility. Systems using Passport.js, JWT, or session-based authentication can verify users and protect private resources. Passwords should always be securely hashed rather than stored as plain text.",
          "Backend applications should also implement request validation, centralized error handling, rate limiting, logging, and appropriate authorization checks. These practices help protect applications against common vulnerabilities and make debugging easier."
        ]
      },
      {
        heading: "Database Design and Management",
        content: [
          "Database architecture has a significant impact on application performance and long-term maintainability. Choosing a database should depend on the structure of the data, relationships, consistency requirements, and expected query patterns.",
          "MongoDB is a document-oriented database that stores information in flexible BSON documents. It is useful when application data has flexible structures or when developers need to evolve document schemas over time. Mongoose provides schema definitions, validation, middleware, and convenient database operations for Node.js applications.",
          "Relational databases such as PostgreSQL and MySQL organize information into tables connected through relationships. They are particularly useful when applications require structured schemas, transactions, complex joins, and strong relational integrity.",
          "Good database design includes appropriate indexing, data validation, query optimization, connection management, and backup strategies. Indexes can significantly improve read performance, although unnecessary indexes increase storage requirements and can slow down writes.",
          "For applications with increasing traffic, caching systems such as Redis can reduce repeated database queries and improve response times. Frequently accessed information can be stored temporarily in memory and reused when appropriate."
        ]
      },
      {
        heading: "Security and Application Reliability",
        content: [
          "Security should be considered from the beginning of application development rather than added as an afterthought. Applications frequently process personal information, credentials, payment details, and other sensitive data.",
          "HTTPS should be enabled to encrypt communication between clients and servers. Sensitive configuration values, API keys, and database credentials should be stored in environment variables rather than committed to public repositories.",
          "Developers should validate incoming data on the server, implement authorization checks, use secure session settings, and protect against common attacks such as SQL injection, cross-site scripting, and cross-site request forgery.",
          "Reliability also requires proper monitoring, structured logging, error reporting, automated tests, and database backup procedures. These practices make it easier to identify failures and recover from unexpected situations."
        ]
      },
      {
        heading: "Scaling and Performance Optimization",
        content: [
          "An application that performs well with a few hundred users may struggle when thousands of users access it simultaneously. Scalability involves designing systems that can accommodate increasing workloads without sacrificing reliability or performance.",
          "Horizontal scaling distributes application traffic across multiple server instances using a load balancer. Vertical scaling increases the resources available to an existing server, such as CPU and memory.",
          "Caching, database indexing, asynchronous processing, optimized API responses, and content delivery networks can all improve performance. Background jobs can handle time-consuming operations such as email delivery, report generation, and file processing without blocking user requests.",
          "Cloud platforms such as AWS provide infrastructure services that support deployment, storage, networking, monitoring, and scaling. Choosing the appropriate architecture depends on the application's complexity, budget, expected traffic, and operational requirements."
        ]
      },
      {
        heading: "Deployment and Continuous Improvement",
        content: [
          "Development does not end when an application works locally. It must be deployed to a production environment where users can access it reliably.",
          "Applications can be deployed using virtual machines, containers, managed hosting services, or serverless infrastructure. Tools such as Docker help package applications with their dependencies, reducing differences between development and production environments.",
          "Continuous Integration and Continuous Deployment pipelines automate important stages of software delivery. Platforms such as GitHub Actions can run tests, build production assets, and deploy applications whenever changes are pushed to a repository.",
          "After deployment, developers should monitor application performance, analyze errors, collect feedback, and continuously improve the product. A good development workflow treats deployment as an ongoing process rather than a one-time activity."
        ]
      },
      {
        heading: "Conclusion",
        content: [
          "Building scalable full-stack applications requires more than knowledge of individual programming languages and frameworks. It requires understanding how frontend interfaces, backend services, databases, security, and infrastructure work together.",
          "React, Node.js, Express, MongoDB, PostgreSQL, Redis, Docker, and AWS provide a powerful ecosystem for developing modern digital products. However, the right technology choices should always be guided by actual project requirements.",
          "The most effective approach is to start with a clean architecture, build reliable foundations, measure performance, and improve the system as it grows. Good software is not just software that works today; it is software that can continue evolving tomorrow."
        ]
      }
    ]
  },

  "ai-real-world-applications": {
    category: "Artificial Intelligence",
    date: "November 02, 2026",
    readTime: "13 min read",
    title: "Integrating AI into Real-World Applications",
    description:
      "Exploring how artificial intelligence, machine learning, large language models, and intelligent automation are transforming modern software products.",
    image: "/images/blog-ai.png",

    sections: [
      {
        heading: "Introduction",
        content: [
          "Artificial intelligence is changing the way modern software applications are designed and developed. Applications are no longer limited to executing predefined instructions; they can now analyze information, recognize patterns, generate content, and assist users in making decisions.",
          "From conversational assistants and recommendation systems to fraud detection and intelligent document processing, AI is becoming an important part of everyday digital products.",
          "However, successfully integrating AI into an application requires more than connecting an API. Developers must understand the problem, select an appropriate model, design reliable data pipelines, and ensure that generated outputs are useful, secure, and consistent."
        ]
      },
      {
        heading: "Understanding Artificial Intelligence and Machine Learning",
        content: [
          "Artificial intelligence refers to the broader field of developing systems that perform tasks commonly associated with human intelligence. These tasks include language understanding, image recognition, planning, reasoning, and decision support.",
          "Machine learning is a subset of AI in which systems learn patterns from data instead of relying entirely on explicitly programmed rules. Models are trained using datasets and evaluated based on their ability to make predictions on previously unseen information.",
          "Supervised learning uses labeled examples to train models for tasks such as classification and regression. Unsupervised learning identifies patterns or groups in data without predefined labels. Reinforcement learning focuses on learning through interactions and rewards.",
          "Deep learning uses multilayer neural networks to learn complex representations. It powers many modern applications involving computer vision, speech recognition, natural language processing, and generative AI.",
          "Understanding these differences helps developers select the right approach instead of treating every problem as a requirement for a large language model."
        ]
      },
      {
        heading: "Large Language Models and AI APIs",
        content: [
          "Large Language Models, commonly known as LLMs, are neural network models trained on large collections of text and other data. They can generate responses, summarize information, explain concepts, transform content, and assist with programming tasks.",
          "Developers can integrate these capabilities through APIs rather than training large models from scratch. This makes advanced AI functionality accessible to startups, individual developers, and established businesses.",
          "An application can send a user request to an AI service through a backend endpoint, receive the model response, and display the result through its frontend interface. Providers offer different models with varying capabilities, costs, context windows, and latency characteristics.",
          "Good integrations use structured prompts, clear instructions, input validation, output parsing, and error handling. For applications requiring predictable data, structured JSON outputs or schema-constrained responses can reduce formatting problems.",
          "It is also important to protect API credentials. Requests should generally pass through a secure backend rather than exposing private API keys inside frontend JavaScript."
        ]
      },
      {
        heading: "Retrieval-Augmented Generation (RAG)",
        content: [
          "One limitation of language models is that they may not automatically know the latest or private information stored inside an application's database. Retrieval-Augmented Generation addresses this by connecting language models to external knowledge sources.",
          "A typical RAG pipeline begins by collecting documents, dividing them into smaller chunks, and converting those chunks into numerical representations called embeddings. These embeddings are stored in a vector database or another searchable storage system.",
          "When a user asks a question, the application converts the query into an embedding and searches for semantically relevant information. The retrieved documents are then included as context in the prompt sent to the language model.",
          "The model uses this additional context to generate an answer grounded in the retrieved information. This approach is useful for document assistants, company knowledge bases, customer support systems, and educational applications.",
          "RAG does not guarantee perfect answers. Retrieval quality, document freshness, chunking strategy, access permissions, and model behavior all influence the final result. Applications should also provide citations or references when users need to verify important information."
        ]
      },
      {
        heading: "Machine Learning in Practical Applications",
        content: [
          "Machine learning is especially valuable when applications need to identify patterns or make predictions using historical data. Recommendation systems can analyze user behavior to suggest relevant products, videos, or services.",
          "Fraud detection systems can identify unusual transaction patterns and assign risk scores to suspicious activities. Similarly, predictive maintenance systems can analyze sensor readings to estimate when equipment may require maintenance.",
          "Computer vision models can identify objects, classify images, detect defects, and extract information from visual inputs. Natural language processing models can classify text, identify sentiment, extract entities, and organize large collections of documents.",
          "For example, a URL security application could extract features from website addresses and use a trained classification model to identify potentially malicious links. The model's predictions could then be exposed through a backend API and displayed through a browser extension.",
          "The quality of any machine learning application depends heavily on its dataset. Developers must consider data quality, class imbalance, feature selection, model evaluation, and the possibility of overfitting."
        ]
      },
      {
        heading: "AI Agents and Intelligent Automation",
        content: [
          "AI agents extend basic language model integrations by combining reasoning, tools, and multi-step workflows. Rather than generating a single response, an agent can decide which actions are necessary to complete a task.",
          "For example, a customer support agent might classify a customer request, search a knowledge base, retrieve an order status, and prepare a response. A development assistant could inspect project documentation, analyze an error, and suggest a solution.",
          "Workflow automation platforms such as n8n allow developers to connect AI models with APIs, databases, webhooks, and external services. This makes it possible to build practical automation pipelines without implementing every integration manually.",
          "However, autonomous workflows should have clear permissions and boundaries. Important operations such as payments, account changes, data deletion, and external communications should include appropriate validation and human approval.",
          "Reliable agents also require execution limits, tool-level permissions, logging, error recovery, and protection against malicious instructions embedded in untrusted data."
        ]
      },
      {
        heading: "Building an AI-Powered Full-Stack Application",
        content: [
          "A production-ready AI application needs a complete software architecture. The frontend collects user input and presents results, while the backend manages authentication, business logic, model communication, and data access.",
          "A typical architecture could use React for the interface, Node.js and Express for backend APIs, MongoDB or PostgreSQL for application data, and an external AI provider for model inference.",
          "The backend can validate user requests, retrieve relevant information, construct model prompts, call AI services, and process their responses. For long-running operations, background workers and queues can prevent requests from remaining open unnecessarily.",
          "Developers should also implement usage limits, caching where appropriate, request timeouts, retry policies, and cost monitoring. These measures are especially important when AI services charge based on tokens or other usage metrics.",
          "Before launching an AI feature, test it against realistic user inputs, edge cases, ambiguous requests, and potentially harmful prompts. Measure response quality, latency, cost, and failure rates rather than relying only on a few successful demonstrations."
        ]
      },
      {
        heading: "Challenges, Security, and Responsible AI",
        content: [
          "AI applications introduce challenges that traditional software systems do not always face. Language models can produce incorrect information, misunderstand instructions, or generate outputs that appear convincing despite being inaccurate.",
          "Developers should avoid giving AI systems unrestricted access to sensitive resources. API keys, personal information, financial records, and confidential business data must be handled through appropriate security controls.",
          "Input validation, output verification, authorization checks, audit logs, and human review are essential for applications that influence important decisions.",
          "Another consideration is model bias. Training data can contain historical biases that influence predictions and generated responses. Applications should be evaluated across different scenarios and user groups to identify potential problems.",
          "Responsible AI development means being transparent about system limitations, protecting user data, monitoring model behavior, and ensuring that humans retain appropriate control over consequential decisions."
        ]
      },
      {
        heading: "Conclusion",
        content: [
          "Artificial intelligence offers developers powerful opportunities to build applications that are more adaptive, intelligent, and useful. Machine learning, LLMs, RAG pipelines, computer vision, and AI agents each provide different ways to solve practical problems.",
          "The real value of AI is not in adding a chatbot to every application. It is in identifying repetitive, complex, or information-intensive tasks where intelligent systems can deliver measurable improvements.",
          "By combining AI capabilities with strong backend engineering, reliable databases, secure APIs, and thoughtful user experience design, developers can build products that solve real-world problems while remaining maintainable and scalable."
        ]
      }
    ]
  },

  "devops-workflow": {
    category: "DevOps",
    date: "November 02, 2026",
    readTime: "12 min read",
    title: "A Practical DevOps Workflow for Developers",
    description:
      "A practical guide to Docker, Linux, CI/CD pipelines, cloud infrastructure, monitoring, and automated software deployment.",
    image: "/images/blog-devops.png",

    sections: [
      {
        heading: "Introduction",
        content: [
          "Writing application code is only one part of software development. Once an application is built, it must be tested, packaged, deployed, monitored, and maintained in a production environment.",
          "As software systems become more complex, manually managing deployments and infrastructure can lead to configuration errors, inconsistent environments, and unnecessary operational work.",
          "DevOps brings development and operations practices together through collaboration, automation, continuous integration, continuous delivery, and infrastructure management. Its primary goal is to make software delivery more reliable, repeatable, and efficient."
        ]
      },
      {
        heading: "Understanding DevOps",
        content: [
          "DevOps is a combination of cultural practices, processes, and technologies that help development and operations teams work together throughout the software lifecycle.",
          "Traditionally, development teams focused on writing features while operations teams handled infrastructure and deployment. This separation could create communication gaps and delays when applications moved from development into production.",
          "DevOps encourages shared responsibility, automated workflows, faster feedback, and continuous improvement. Developers become more involved in how their applications are deployed and monitored, while infrastructure teams support reliable delivery.",
          "Important DevOps practices include version control, automated testing, continuous integration, continuous delivery, infrastructure as code, monitoring, and incident management."
        ]
      },
      {
        heading: "Linux and Server Management",
        content: [
          "Linux is widely used in cloud infrastructure and production environments because it provides flexibility, stability, automation capabilities, and extensive tooling.",
          "Developers should understand essential Linux commands for navigating directories, managing files, inspecting processes, installing packages, checking disk usage, and viewing application logs.",
          "Commands such as ls, cd, pwd, grep, find, chmod, chown, systemctl, and journalctl are useful when managing production servers.",
          "Server administration also involves configuring users, SSH access, firewalls, environment variables, networking, and service permissions. Understanding these fundamentals makes it easier to deploy and troubleshoot applications.",
          "For example, a React application can be built locally and transferred to an Ubuntu server using SCP. Nginx can then serve the generated static files over HTTP or HTTPS."
        ]
      },
      {
        heading: "Containerization with Docker",
        content: [
          "One common challenge in software development is ensuring that an application behaves consistently across different environments. A project might work correctly on a developer's laptop but fail on a production server because of missing dependencies or different software versions.",
          "Docker addresses this problem by packaging applications and their dependencies into containers. A container provides an isolated execution environment while sharing the host operating system's kernel.",
          "A Dockerfile defines the instructions required to build an application image. This can include selecting a base image, installing dependencies, copying application files, configuring environment variables, and defining the startup command.",
          "Docker Compose makes it easier to manage multiple related containers through a single configuration file. For example, a development environment could contain a Node.js backend, MongoDB database, Redis cache, and supporting services.",
          "Containers improve portability and simplify deployment, but they also require thoughtful configuration of persistent storage, networking, secrets, resource limits, and image security."
        ]
      },
      {
        heading: "Continuous Integration and Continuous Delivery",
        content: [
          "Continuous Integration, or CI, is the practice of frequently integrating code changes into a shared repository and automatically checking whether those changes work correctly.",
          "A typical CI pipeline can install dependencies, run linting, execute automated tests, and build the application. This helps detect problems before changes reach production.",
          "Continuous Delivery extends this process by ensuring that the application is always ready for deployment. Continuous Deployment goes further by automatically releasing successful changes into production.",
          "GitHub Actions is a popular platform for implementing CI/CD workflows. Developers can define workflows using YAML files and trigger them when code is pushed, pull requests are opened, or releases are created.",
          "A React application pipeline might install npm dependencies, run tests, execute npm run build, and upload the generated assets to a hosting environment. A backend pipeline could build a Docker image and deploy it to a cloud server.",
          "Good pipelines should include automated tests, environment-specific configuration, deployment permissions, and a rollback strategy."
        ]
      },
      {
        heading: "Cloud Infrastructure with AWS",
        content: [
          "Cloud computing allows developers to access computing, storage, networking, and application services without maintaining all physical infrastructure themselves.",
          "Amazon Web Services provides a broad collection of cloud services. EC2 offers virtual machines for running applications, S3 provides object storage, CloudFront distributes content through a global content delivery network, and Route 53 provides DNS management.",
          "A simple React deployment can use an EC2 instance running Ubuntu and Nginx. The application is built into static assets, uploaded to the server, and served through Nginx. An Elastic IP provides a stable public IP address that can be connected to a custom domain.",
          "For more advanced deployments, developers can use load balancers, Auto Scaling groups, container services, managed databases, and centralized logging.",
          "The best architecture depends on application traffic, performance requirements, security, operational complexity, and budget. Cloud infrastructure should be selected based on actual needs rather than simply using the largest available resources."
        ]
      },
      {
        heading: "Infrastructure as Code",
        content: [
          "Infrastructure as Code, commonly known as IaC, is the practice of defining infrastructure through configuration files instead of manually creating every resource through a graphical console.",
          "Tools such as Terraform allow developers to describe cloud resources, networking configurations, permissions, and infrastructure dependencies using declarative configuration.",
          "This approach makes infrastructure easier to reproduce, review, version, and maintain. Development, staging, and production environments can be created using consistent definitions.",
          "IaC also improves collaboration because infrastructure changes can be reviewed through the same version control workflows used for application code.",
          "However, infrastructure changes should be tested carefully. Incorrect configurations can expose services publicly, remove important resources, or create unexpected cloud costs."
        ]
      },
      {
        heading: "Monitoring, Logging, and Reliability",
        content: [
          "Deployment is not the final stage of DevOps. Once an application is running, developers need to understand how it behaves under real-world conditions.",
          "Monitoring involves collecting information about application availability, response times, CPU usage, memory consumption, network activity, and error rates.",
          "Logging provides detailed records of application events. Structured logs make it easier to search for errors, trace requests, and understand what happened during a failure.",
          "Cloud monitoring services such as Amazon CloudWatch can collect metrics and logs from AWS resources. Other tools such as Prometheus and Grafana are commonly used to monitor infrastructure and visualize system performance.",
          "A reliable system should also include health checks, alerting, backups, recovery procedures, and appropriate incident response practices. Monitoring should help teams identify problems before they significantly affect users."
        ]
      },
      {
        heading: "Security and DevSecOps",
        content: [
          "Security is an essential part of every deployment pipeline. DevSecOps extends DevOps practices by integrating security checks throughout software development and infrastructure management.",
          "Secrets such as database passwords, cloud credentials, and API keys should never be committed directly into source code. Dedicated secrets management systems and environment-specific configuration should be used instead.",
          "Teams should regularly scan application dependencies, container images, and infrastructure configurations for vulnerabilities. Access permissions should follow the principle of least privilege.",
          "Network security groups, firewalls, HTTPS, secure SSH authentication, and regular software updates help reduce the attack surface of production systems.",
          "Automated security checks can be integrated into CI/CD pipelines so that vulnerabilities are identified before an application is released."
        ]
      },
      {
        heading: "Building a Complete DevOps Workflow",
        content: [
          "A practical DevOps workflow begins with source code stored in a version control system such as Git. Developers create branches, implement features, and submit changes through pull requests.",
          "A CI pipeline automatically installs dependencies, runs tests, performs code quality checks, and builds the application. After successful validation, the application is packaged and prepared for deployment.",
          "The deployment pipeline releases the application to a staging environment for additional verification. Once approved, it can be deployed to production using automated scripts or deployment services.",
          "After deployment, monitoring systems track application health and performance. Logs and alerts help developers investigate failures, while automated rollback procedures can restore a previous working version when necessary.",
          "This process creates a repeatable software delivery lifecycle in which every release follows a consistent sequence of validation, deployment, and monitoring."
        ]
      },
      {
        heading: "Conclusion",
        content: [
          "DevOps is an important part of modern software engineering because it connects application development with reliable infrastructure and continuous delivery.",
          "Linux, Git, Docker, GitHub Actions, AWS, Terraform, Nginx, and monitoring tools provide a strong foundation for building practical DevOps workflows.",
          "Developers do not need to master every tool immediately. A good learning path is to begin with Linux and Git, understand application deployment, learn Docker, automate builds with CI/CD, and gradually explore cloud infrastructure and infrastructure as code.",
          "The ultimate goal is to build a software delivery process that is secure, automated, observable, and repeatable. When these practices are implemented effectively, teams can spend less time managing deployments and more time building valuable software."
        ]
      }
    ]
  }
};


function BlogArticle() {
  const { slug } = useParams();
  const article = articleData[slug];

  useEffect(() => {
    if (article) {
      trackMetaEvent("ViewContent", {
        content_name: article.title,
        content_category: article.category,
      });
    }
  }, [article]);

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
              {section.content.map((paragraph, paragraphIndex) => (
  <p key={paragraphIndex}>{paragraph}</p>
))}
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
