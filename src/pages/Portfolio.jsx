import { Link } from "react-router-dom";
import { ContentLayout } from "@/components/layout/content-layout";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { projects } from "@/data/projects";
import { slugify } from "@/lib/utils";

/* Hero section */
function HeroSection() {
  return (
    <section className="flex flex-col gap-7">
      <h1 className="text-7xl font-extrabold">Portfolio</h1>
      <p className="text-xl leading-relaxed w-[50%]">
        Explore my projects — each built with precision, innovation, and
        attention to real-world impact.
      </p>
    </section>
  );
}

/* Project card */
function ProjectCard({ title, role, date, description, techStack, githubUrl, demoUrl }) {
  return (
    <Card className="w-full p-6 border rounded-xl shadow-md hover:shadow-lg transition">
      <CardContent className="flex flex-col gap-3">
        <Link to={`/portfolio/${slugify(title)}`} className="hover:underline">
          <CardTitle className="text-3xl font-bold">{title}</CardTitle>
        </Link>
        {(role || date) && (
          <p className="text-sm text-sky-500">{[role, date].filter(Boolean).join(" · ")}</p>
        )}
        <CardDescription className="text-lg">{description}</CardDescription>

        <div className="flex flex-wrap gap-2 mt-2">
          {techStack?.map((tech) => (
            <span
              key={tech}
              className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-row gap-5 mt-3">
          <Link
            to={`/portfolio/${slugify(title)}`}
            className="text-sky-600 hover:underline font-semibold"
          >
            Details
          </Link>

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline font-semibold"
            >
              GitHub Repo
            </a>
          )}

          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer"
              className="text-green-600 hover:underline font-semibold"
            >
              Live Demo
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/* Main page */
export default function Portfolio() {
  return (
    <ContentLayout pathname="Portfolio">
      <HeroSection />
      <section className="my-10 flex flex-col gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </section>
    </ContentLayout>
  );
}
