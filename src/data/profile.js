// Your personal info. Everything here is shown across the site
// (sidebar, hero, about page, contact page, footer).

export const profile = {
  name: "Husnain Ali",
  initials: "HA",
  tagline: "Full-Stack Software Engineer | React/TypeScript | Python/Django | AI/LLM Systems",
  location: "Passau, Germany",
  photo: "/profile.jpg", // file in /public
  cv: "/Husnain_Ali_CV.pdf", // file in /public, shown as "Download CV"

  // Rotating titles under your name on the home page.
  roles: ["Full-Stack Software Engineer", "React / TypeScript Developer", "Python / Django Developer", "AI / LLM Systems"],

  heroIntro:
    "Full-stack developer building multi-tenant AI SaaS features with React/TypeScript, Django REST Framework, PostgreSQL, Redis and WebSockets. M.Sc. Computer Science student at the University of Passau, open to Werkstudent roles (Remote across Germany / Hybrid in Munich & Bavaria).",

  // "Overview" section on the home page.
  overview:
    "I’m a full-stack developer who has shipped production features for a multi-tenant AI SaaS product across React/TypeScript, Django REST Framework, PostgreSQL, Redis and WebSockets. I build LLM workflows with model failover, agent tools and secure OAuth-based integrations, and I’ve worked on Stripe billing, async processing, CI/CD and production debugging. I’m now studying for my M.Sc. in Computer Science at the University of Passau and am available for part-time Werkstudent work (up to 20h/week, open to Remote across Germany or Hybrid in Munich/Bavaria).",

  // "About Me" section on the about page.
  about:
    "I’m a full-stack developer based in Passau, Germany. Most recently, I worked as a Full Stack Developer at EvolveEdge Technologies, building production features for Stammer.ai, a multi-tenant AI SaaS platform. Prior to that, I built client web applications as a freelance developer and completed an API engineering internship at APIMatic. I earned my B.S. in Computer Science from FAST-NUCES in Islamabad and am currently pursuing my M.Sc. in Computer Science at the University of Passau. I am legally eligible to work in Germany and actively looking for a Werkstudent role alongside my studies.",

  // Shown on the contact page.
  availability: "Open to Werkstudent roles: up to 20 hours/week during semester, 40 hours/week during breaks. Remote across Germany or Hybrid in Munich/Regensburg/Bavaria.",

  // Shown on the about page.
  languages: [
    { name: "English", level: "Fluent" },
    { name: "German", level: "A1 (Actively learning, targeting B1)" },
  ],

  email: "husnainali2721@gmail.com",
  phone: "+49 175 5314502",

  socials: {
    github: "https://github.com/Husnain-allly",
    linkedin: "http://linkedin.com/in/husnain-ali-fullstack/",
  },

  // Cards under the "Overview" section. Icons are files in /public.
  services: [
    { title: "Full-Stack Development", icon: "/web.png" },
    { title: "AI / LLM Systems", icon: "/bot.png" },
    { title: "Backend & APIs", icon: "/SD.png" },
    { title: "Testing & Debugging", icon: "/tester.png" },
  ],
};
