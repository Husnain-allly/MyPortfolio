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
    title: "Software Engineering Intern (Backend / API)",
    company: "APIMatic",
    location: "Islamabad, Pakistan",
    points: [
      "Developed, tested and validated SDK-generation workflows from OpenAPI specifications across JavaScript, TypeScript, Python, Java, C#, Go and Ruby, contributing to developer tooling, generated client libraries and technical documentation.",
      "Collaborated with team members to identify and resolve software bugs, improving overall software quality.",
    ],
  },
  {
    date: "2023 - 2025",
    title: "Freelance Full-Stack Developer",
    company: "Self-Employed",
    location: "Remote",
    description: "Delivered custom full-stack web applications, e-commerce, and client booking platforms.",
    points: [
      "Designed, developed, and deployed full-stack products from scratch (including AlNoor EdTech) using React, Node.js/Express, Firebase, and Tailwind CSS.",
      "Engineered secure checkout and payment workflows (PayPal, Safepay, Cash on Delivery) with server-side validation and idempotent order handling.",
      "Managed end-to-end client delivery, technical architecture, database schemas, responsive UI, and cloud deployment.",
    ],
  },
  {
    date: "July 2024",
    title: "Software Developer Intern",
    location: "Islamabad, Pakistan",
    description:
      "Learned full-stack web development and built MERN stack applications from scratch, strengthening foundational skills in JavaScript, React, Node.js, and MongoDB.",
  },
  {
    date: "January 2023",
    title: "UI/UX Designer",
    location: "Lahore, Pakistan",
    description:
      "Contributed to designing intuitive and visually appealing user interfaces and prototypes for client web projects.",
  },
];
