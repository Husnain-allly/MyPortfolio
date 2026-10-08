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
    "Full-stack developer building multi-tenant AI SaaS features with React/TypeScript, Django REST Framework, PostgreSQL, Redis and WebSockets. M.Sc. Computer Science student at the University of Passau, open to Werkstudent roles.",

  // "Overview" section on the home page.
  overview:
    "I’m a full-stack developer who has shipped production features for a multi-tenant AI SaaS product across React/TypeScript, Django REST Framework, PostgreSQL, Redis and WebSockets. I build LLM workflows with model failover, agent tools and secure OAuth-based integrations, and I’ve worked on Stripe billing, async processing, CI/CD and production debugging. I’m now studying for my M.Sc. in Computer Science at the University of Passau and am available for part-time Werkstudent work during the semester.",

  // "About Me" section on the about page.
  about:
    "I’m a full-stack developer based in Passau, Germany. Until September 2026 I worked as a Full Stack Developer at EvolveEdge Technologies in Lahore, building production features for Stammer.ai, a multi-tenant AI SaaS product, across a React/TypeScript frontend and a Django/DRF backend. I earned my B.S. in Computer Science from FAST-NUCES in Islamabad and started my M.Sc. in Computer Science at the University of Passau in October 2026. I’m looking for a Werkstudent role alongside my studies.",

  // Shown on the contact page.
  availability: "Open to Werkstudent roles: up to 20 hours/week during the semester, full-time during semester breaks.",

  // Shown on the about page.
  languages: [
    { name: "English", level: "Fluent" },
    { name: "German", level: "A1, currently learning" },
  ],

  email: "husnainali2721@gmail.com",
  phone: "+49 175 5314502",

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
