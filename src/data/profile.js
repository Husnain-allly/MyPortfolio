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
    "Welcome to my digital corner! I build production web applications, SaaS products and AI-enabled systems, from the first requirement to production debugging.",

  // "Overview" section on the home page.
  overview:
    "I’m a Full-Stack Software Engineer with 2.5 years of combined professional and hands-on software development experience building production web applications, SaaS products and AI-enabled systems. I’m strong with React, TypeScript, Node.js, Python/Django, PostgreSQL, REST APIs and Git-based development, and I’m used to owning features end to end: from requirements and implementation through testing, code review, release and production debugging. I also have hands-on experience with LLM integrations, AI-agent workflows, MCP-based tool integrations, automation and secure multi-tenant systems.",

  // "About Me" section on the about page.
  about:
    "I’m a Full-Stack Software Engineer based in Passau, Germany. I currently work as a Full Stack Developer at EvolveEdge Technologies, building production features for Stammer.ai, a multi-tenant AI SaaS product, across a React/TypeScript frontend and a Django/DRF backend. I earned my B.S. in Computer Science from FAST-NUCES in Islamabad and am starting my M.Sc. in Computer Science at the University of Passau in October 2026.",

  // Shown on the contact page.
  availability: "Available for 15-20 hours/week during the semester.",

  email: "husnainali2721@gmail.com",
  phone: "+92 348 4485412",

  socials: {
    github: "https://github.com/Husnain-allly",
    facebook: "https://www.facebook.com/share/1BJaibqQw4/?mibextid=wwXIfr/",
    instagram: "https://www.instagram.com/husnain_allly?igsh=NTFibTczMHVxdmtp&utm_source=qr/",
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
