// Skills shown as 3D balls on the home page.
//
// TO ADD A SKILL: put a square logo (PNG) in /public, then add a line:
//   { name: "Rust", icon: "/rust.png" },
//
// NOTE: keep this list to 15 or fewer. Each ball is its own 3D canvas and
// browsers only allow ~16 per page (the home page star background uses one).

export const skills = [
  { name: "ReactJS", icon: "/reactjs.png" },
  { name: "TypeScript", icon: "/typescript.png" },
  { name: "JavaScript", icon: "/javascript.png" },
  { name: "NextJS", icon: "/NEXT.png" },
  { name: "TailwindCSS", icon: "/tailwind.png" },
  { name: "NodeJS", icon: "/nodejs.png" },
  { name: "Python", icon: "/python.png" },
  { name: "Django", icon: "/django.png" },
  { name: "PostgreSQL", icon: "/postgresql.png" },
  { name: "Redis", icon: "/redis.png" },
  { name: "MongoDB", icon: "/mongodb.png" },
  { name: "Firebase", icon: "/firebase.png" },
  { name: "Git", icon: "/git.png" },
];

// Full skill list, shown by category under the 3D balls.
// Add a skill to any category, or add a new { category, items } block.
export const skillGroups = [
  {
    category: "Frontend",
    items: ["React.js", "TypeScript", "JavaScript", "Next.js", "React Query", "Tailwind CSS", "Material UI"],
  },
  {
    category: "Backend & APIs",
    items: ["Python", "Django", "Django REST Framework", "Node.js", "Express.js", "REST APIs", "Webhooks", "OAuth 2.0/2.1", "WebSockets"],
  },
  {
    category: "AI / LLM",
    items: ["Hybrid RAG (BM25, RRF)", "pgvector", "Ollama", "OpenAI", "Anthropic", "xAI", "AI-agent workflows", "MCP", "Pinecone", "RAG evaluation", "Real-time LLM streaming"],
  },
  {
    category: "Data & DevOps",
    items: ["PostgreSQL", "pgvector", "Redis", "Firebase/Firestore", "MongoDB", "Docker", "AWS S3", "PgBouncer", "Nginx", "GitHub Actions", "CI/CD"],
  },
  {
    category: "Engineering",
    items: ["Git/GitHub", "Pull requests", "Unit & integration testing", "Debugging", "Code reviews", "Technical documentation", "Performance optimization"],
  },
];
