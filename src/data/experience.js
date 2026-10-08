// Your journey, shown as the timeline on the About page.
//
// TO ADD AN EXPERIENCE: copy one block below, paste it at the TOP of the
// list (newest first), and fill it in. Only "date" and "title" are required;
// use "points" for bullet points and/or "description" for a paragraph.
//
//   {
//     date: "Mar 2026 - Present",
//     title: "Software Engineer",
//     company: "Company Name",
//     location: "Remote",
//     description: "One-line summary.",
//     points: [
//       "What you built or achieved.",
//       "Another highlight.",
//     ],
//   },

export const experience = [
  {
    date: "Jan 2026 - Sep 2026",
    title: "Full Stack Developer",
    company: "EvolveEdge Technologies",
    location: "Lahore, Pakistan",
    description: "Selected product: Stammer.ai, a multi-tenant AI SaaS product.",
    points: [
      "Developed production features for a multi-tenant AI SaaS product across a React/TypeScript frontend and Django/DRF backend with PostgreSQL, Redis and asynchronous processing, owning work from implementation through production troubleshooting.",
      "Built AI/LLM product capabilities across OpenAI, Anthropic and xAI, including model failover, real-time WebSocket token streaming and agent-driven workflows used in production.",
      "Built MCP connector infrastructure enabling AI agents to interact with external SaaS tools through OAuth 2.1, Dynamic Client Registration, PKCE and controlled tool execution.",
      "Designed REST API and integration workflows for payments, messaging and external services with authentication, idempotency, structured error handling and maintainable production behavior.",
      "Engineered transaction-safe Stripe billing and wallet workflows with PostgreSQL row locks and durable idempotency controls, validating critical behavior through integration testing and production debugging.",
      "Built internal and platform tooling including reporting services, admin/integration workflows, real-time infrastructure and asynchronous worker/database routing across 9 RQ queues.",
      "Contributed to Git-based code reviews, architectural discussions, sprint delivery and CI/CD workflows while improving tenant authorization, OAuth security, payment validation and high-traffic application paths.",
    ],
  },
  {
    date: "Jun 2025 - Aug 2025",
    title: "Backend / API Developer",
    company: "APIMatic",
    location: "Islamabad, Pakistan",
    points: [
      "Developed, tested and validated SDK-generation workflows from OpenAPI specifications across JavaScript, TypeScript, Python, Java, C#, Go and Ruby, contributing to developer tooling, generated client libraries and technical documentation.",
      "Collaborated with team members to identify and resolve software bugs, improving overall software quality.",
    ],
  },
  {
    date: "July 2024",
    title: "First Internship",
    description:
      "I got my first internship as a Software Developer in the IT industry, where I learned full-stack web development and built several MERN stack projects from scratch.",
  },
  {
    date: "January 2023",
    title: "UI/UX Designer",
    description:
      "I worked remotely as a UI/UX Designer for a Lahore-based IT company for one month, where I contributed to designing intuitive and visually appealing interfaces for client projects.",
  },
  {
    date: "June 2022",
    title: "Web Programming Course",
    description:
      "I completed a hands-on web programming course focused on the MERN Stack, strengthening my skills in JavaScript, React, Node.js, and MongoDB through project-based learning.",
  },
];
