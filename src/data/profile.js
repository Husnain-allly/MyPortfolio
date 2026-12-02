// Your personal info. Everything here is shown across the site
// (sidebar, hero, about page, contact page, footer).

export const profile = {
  name: "Husnain Ali",
  initials: "HA",
  tagline: "AI Engineer | LLM Systems, RAG & Agents | Python/Django · React/TypeScript",
  location: "Passau, Germany",
  photo: "/profile.jpg", // file in /public
  cv: "/Husnain_Ali_CV.pdf", // file in /public, shown as "Download CV"

  // Rotating titles under your name on the home page.
  roles: ["AI / LLM Engineer", "RAG & Agent Systems", "Python / Django Developer", "Full-Stack Engineer"],

  heroIntro:
    "AI engineer who ships production LLM systems: multi-provider model failover, real-time token streaming, MCP agent tool connectors and evaluated hybrid RAG, built end to end with Python/Django and React/TypeScript. M.Sc. Computer Science student at the University of Passau, open to Werkstudent roles (Remote across Germany / Hybrid in Munich & Bavaria).",

  // "Overview" section on the home page.
  overview:
    "I’m an AI engineer who has shipped production LLM features for Stammer.ai, a multi-tenant AI agent platform: model failover across OpenAI, Anthropic and xAI, real-time WebSocket token streaming, and Model Context Protocol (MCP) connectors that let agents act on external SaaS tools via OAuth 2.1. I also build and evaluate retrieval systems, like WerkFlow, a hybrid BM25 + pgvector RAG pipeline benchmarked on TechQA. My full-stack background (Django REST Framework, React/TypeScript, PostgreSQL, Redis, async workers, Stripe billing, CI/CD) means I can take AI features from prototype to production. I’m now studying for my M.Sc. in Computer Science at the University of Passau and am available for part-time Werkstudent work (up to 20h/week, open to Remote across Germany or Hybrid in Munich/Bavaria).",

  // "About Me" section on the about page.
  about:
    "I’m an AI engineer with a full-stack background, based in Passau, Germany. Most recently, I worked as a Full Stack Developer at EvolveEdge Technologies, building production LLM and agent features for Stammer.ai, a multi-tenant AI SaaS platform. Prior to that, I built client web applications as a freelance developer and completed an API engineering internship at APIMatic. I earned my B.S. in Computer Science from FAST-NUCES in Islamabad and am currently pursuing my M.Sc. in Computer Science at the University of Passau. I am legally eligible to work in Germany and actively looking for a Werkstudent role alongside my studies.",

  // Shown on the contact page.
  availability: "Open to Werkstudent roles: up to 20 hours/week during semester, 40 hours/week during breaks. Remote across Germany or Hybrid in Munich/Bavaria.",

  // Shown on the about page.
  languages: [
    { name: "English", level: "Fluent" },
    { name: "German", level: "A1 (Actively learning, targeting B1)" },
    { name: "Urdu", level: "Native" },
  ],

  email: "husnainali2721@gmail.com",
  phone: "+49 175 5314502",

  socials: {
    github: "https://github.com/Husnain-allly",
    linkedin: "https://www.linkedin.com/in/husnain-ali-fullstack/",
  },

  // Cards under the "Overview" section. Icons are files in /public.
  services: [
    { title: "AI / LLM Systems", icon: "/bot.png" },
    { title: "Full-Stack Development", icon: "/web.png" },
    { title: "Backend & APIs", icon: "/SD.png" },
    { title: "RAG & Evaluation", icon: "/tester.png" },
  ],
};
