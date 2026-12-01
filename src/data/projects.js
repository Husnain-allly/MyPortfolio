// Your projects. They appear on the Home page (first 6), the Portfolio page
// (all), and each gets its own detail page at /portfolio/<project-title>.
// Order here = order on the site, so put your best work first.
//
// TO ADD A PROJECT: copy this block, paste it into the list, and fill it in.
// Only "title", "description" and "techStack" are required; leave out any
// field you don't have. Screenshots go in /public (e.g. /public/my-app.png).
//
//   {
//     title: "My New App",
//     role: "Independent Project",
//     date: "Jan 2026 - Mar 2026",
//     description: "One or two sentences shown on the project card.",
//     image: "/my-app.png",
//     githubUrl: "https://github.com/Husnain-allly/my-new-app",
//     demoUrl: "https://my-new-app.com",
//     problem: "What problem it solves.",
//     solution: "How it solves it.",
//     techStack: ["React", "Node.js"],
//     features: [
//       { title: "Feature name", description: "What it does." },
//     ],
//   },

export const projects = [
  {
    title: "Stammer.ai",
    role: "Full Stack & GenAI Engineer (Production)",
    date: "Jan 2026 - Sep 2026",
    description: "A multi-tenant white-label AI agent platform. Engineered production GenAI workflows, Model Context Protocol (MCP) tool connectors, real-time token streaming, and transaction-safe Stripe billing.",
    image: "/bot.png",
    demoUrl: "https://stammer.ai/",
    problem: "Agencies and enterprise clients need reliable, white-label AI agents capable of securely accessing external SaaS tools, streaming responses in real time, and maintaining high availability across multiple LLM providers without vendor lock-in or downtime.",
    solution: "Engineered full-stack capabilities across Django REST Framework and React/TypeScript, building automated multi-provider LLM failover, OAuth 2.1-backed MCP tool integration, 9 Redis RQ queues for asynchronous jobs, and PostgreSQL row-locked billing systems.",
    techStack: [
      "Python",
      "Django REST Framework",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Model Context Protocol (MCP)",
      "OpenAI / Anthropic / xAI",
      "WebSockets",
      "Stripe"
    ],
    features: [
      {
        title: "Multi-Model Failover & Token Streaming",
        description: "Implemented real-time WebSocket token streaming with automated provider failover across OpenAI, Anthropic, and xAI to maximize agent uptime."
      },
      {
        title: "Secure MCP Tool Connectors",
        description: "Built Model Context Protocol (MCP) infrastructure with OAuth 2.1, Dynamic Client Registration, and PKCE, enabling AI agents to execute actions on external SaaS tools."
      },
      {
        title: "Asynchronous Task Architecture",
        description: "Routed heavy AI inference, document scraping, and embedding tasks across 9 dedicated Redis RQ queues for non-blocking UI interactions."
      },
      {
        title: "Idempotent Stripe Billing",
        description: "Engineered subscription and wallet billing workflows utilizing PostgreSQL row-level locks and idempotency keys to prevent duplicate transactions."
      }
    ]
  },
  {
    title: "WerkFlow",
    role: "AI & RAG Engineer",
    date: "Nov 2026",
    description: "Evaluated hybrid RAG pipeline for technical support. Combines BM25 and pgvector retrieval (RRF) over 28k documents, reproducible benchmarking on TechQA, and €0-cost local inference via Ollama.",
    githubUrl: "https://github.com/Husnain-allly/werkflow",
    demoUrl: "https://github.com/Husnain-allly/werkflow",
    problem: "Technical support knowledge bases face poor accuracy with naive vector retrieval, hallucinated answers lacking source citations, and steep cloud LLM API costs at scale.",
    solution: "Engineered an evaluated hybrid RAG architecture (BM25 + pgvector with Reciprocal Rank Fusion) over 28,000 TechQA documents, pairing local Qwen3 4B inference with a rigorous evaluation harness for retrieval, citations, and abstention.",
    techStack: [
      "Python",
      "pgvector",
      "PostgreSQL",
      "Ollama",
      "BM25",
      "sentence-transformers",
      "RAG Evaluation",
      "Qwen3"
    ],
    features: [
      {
        title: "Hybrid Retrieval & RRF",
        description: "Fused sparse BM25 and dense embedding search via Reciprocal Rank Fusion (RRF) over 28k support documents, boosting Recall@5 from 0.66 to 0.71 on TechQA."
      },
      {
        title: "Reproducible Evaluation Harness",
        description: "Built automated benchmarks measuring retrieval accuracy, citation attribution, and abstention behavior; evaluated rerankers and prompt templates."
      },
      {
        title: "Local Inference & Hallucination Guardrails",
        description: "Deployed local Qwen3 4B answering via Ollama with strict 'not found' abstention and verifiable source citations at €0 cloud cost."
      }
    ]
  },
  {
    title: "AlNoor EdTech",
    role: "Freelance Full-Stack Developer",
    description: "A full-stack web product I designed, built and deployed independently with React, Node.js/Express and Firebase, bridging Islamic tradition and modern life with structured, actionable educational resources.",
    image: "/alnooredtech.jpg",
    githubUrl: "https://github.com/Husnain-allly/Alnooredtech",
    demoUrl: "https://alnooredtech.com/",
    problem: "Accessing clear, structured Islamic knowledge that is relevant to modern life can be challenging for many learners.",
    solution: "Designed, built and deployed a full-stack web product using React, Node.js/Express and Firebase/Firestore, implementing authentication, admin workflows, REST APIs, responsive UI features and production deployment.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "Firebase/Firestore",
      "Tailwind CSS"
    ],
    features: [
      {
        title: "Secure Checkout",
        description: "Checkout across PayPal, Safepay and Cash on Delivery with server-side validation and idempotent order handling."
      },
      {
        title: "Operational Workflows",
        description: "Courier-service integration and protected admin access for managing orders and content."
      },
      {
        title: "Authentication & REST APIs",
        description: "User authentication, admin workflows and REST APIs built on Node.js/Express and Firebase/Firestore."
      },
      {
        title: "Responsive Design",
        description: "Works seamlessly on desktop and mobile devices."
      }
    ]
  },
  {
    title: "SpecBot",
    role: "Final Year Project",
    date: "Oct 2024 - May 2025",
    description: "SpecBot is an intelligent tool that transforms sequential C/C++ code into optimized parallel code by leveraging hardware specifications. Boosts performance and reduces resource consumption.",
    githubUrl: "https://github.com/Husnain-allly/SpecBot",
    demoUrl: "https://youtu.be/UfYBcB5sBDk",
    problem: "Sequential C/C++ code often does not fully utilize modern hardware capabilities, leading to inefficient performance.",
    solution: "Developed code-parallelization components using parsing, dependency analysis and OpenMP, with Python/Flask integration, testing, debugging and serial-vs-parallel performance evaluation.",
    techStack: [
      "C/C++",
      "OpenMP",
      "Python",
      "Flask",
      "Firebase"
    ],
    features: [
      {
        title: "Code Parallelization",
        description: "Automatically transforms sequential code into optimized parallel code."
      },
      {
        title: "Hardware-Aware Optimization",
        description: "Tailors parallelization to leverage available hardware efficiently."
      },
      {
        title: "Performance Boost",
        description: "Reduces resource consumption and execution time."
      }
    ]
  },


  {
    title: "Auto-Timetable-Generation",
    description: "Creates an optimized weekly timetable using a genetic algorithm (GA), taking into account course clashes, room availability, and professor schedules.",
    githubUrl: "https://github.com/Husnain-allly/Auto-Timetable-Generation",
    demoUrl: "",
    problem: "Manual timetable creation is time-consuming and prone to conflicts.",
    solution: "Automatically generates an optimal timetable using GA with binary encoding and fitness calculations.",
    techStack: [
      "Python",
      "Jupyter Notebook",
      "Docker"
    ],
    features: [
      {
        title: "Genetic Algorithm",
        description: "Iteratively improves timetable quality using evolutionary methods."
      },
      {
        title: "Fitness Calculation",
        description: "Evaluates schedules for clashes, room availability, and professor constraints."
      },
      {
        title: "Docker Deployment",
        description: "Environment setup via Docker for consistent execution."
      }
    ]
  },
  {
    title: "Sports-Hub",
    description: "Developed the front end of a Sports Hub application using React, with user authentication, dynamic content display, and responsive design for enhanced user interaction.",
    githubUrl: "https://github.com/Husnain-allly/Sports-Hub",
    demoUrl: "",
    problem: "Sports enthusiasts need a centralized platform for news, scores, and vendor information.",
    solution: "A responsive React application with real-time updates and dynamic content to improve accessibility and engagement.",
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Firebase"
    ],
    features: [
      {
        title: "Live Scores & Updates",
        description: "Provides real-time sports news and scores."
      },
      {
        title: "User Authentication",
        description: "Secured access and personalized user experience."
      },
      {
        title: "Responsive Design",
        description: "Works seamlessly across devices."
      }
    ]
  },
  {
    title: "Brick-Breaker",
    description: "An x86 Assembly-based game that tracks scores, manages levels, and provides player feedback. Built to run using assemblers like MASM or NASM and playable via DOSBox emulator.",
    githubUrl: "https://github.com/Husnain-allly/Brick-Breaker",
    demoUrl: "",
    problem: "Developing interactive games in low-level assembly requires careful memory, logic, and performance management.",
    solution: "Brick-Breaker demonstrates efficient assembly programming by handling player lives, levels, and score tracking within limited hardware resources.",
    techStack: [
      "x86 Assembly",
      "MASM",
      "NASM",
      "DOSBox"
    ],
    features: [
      {
        title: "Score Tracking",
        description: "Tracks and updates player scores in real-time."
      },
      {
        title: "Level Progression",
        description: "Implements multiple difficulty levels with increasing challenge."
      },
      {
        title: "User Feedback System",
        description: "Displays messages like 'GAME OVER' and 'PRESS ANY KEY TO PLAY' for an engaging experience."
      }
    ]
  }
];
