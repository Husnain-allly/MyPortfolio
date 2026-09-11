import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import { slugify } from "@/lib/utils";

const HOME_PROJECT_COUNT = 6;

/* ---------- ProjectCard ---------- */
function ProjectCard({ title, description, githubUrl, demoUrl, techStack }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex basis-full sm:basis-1/2 lg:basis-1/3 px-3 mb-6"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Card
        className={`flex flex-col w-full transition-all duration-200 ${
          hovered ? "shadow-lg scale-105" : ""
        }`}
      >
        <CardHeader className="p-4">
          <Link to={`/portfolio/${slugify(title)}`}>
            <CardTitle className={`font-bold text-lg ${hovered ? "underline" : ""}`}>
              {title}
            </CardTitle>
          </Link>
        </CardHeader>

        <CardContent className="flex flex-col gap-2 p-4">
          <CardDescription className="text-sm text-muted-foreground">
            {description}
          </CardDescription>

          <div className="flex flex-wrap gap-2 mt-2">
            {techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex justify-between mt-auto p-4">
          {demoUrl && (
            <a href={demoUrl} target="_blank" rel="noreferrer">
              <Button variant="outline" size="sm">
                View Demo
              </Button>
            </a>
          )}

          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noreferrer">
              <Button className="rounded-full w-fit p-0 h-fit bg-white">
                <img src="/gh-icon.png" alt="GitHub" width={24} height={24} />
              </Button>
            </a>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function HomeProjects() {
  return (
    <section className="flex flex-col mb-10 mt-6 px-6 md:px-12">
      <div className="mb-8 text-center md:text-left">
        <p className="sm:text-[18px] text-[14px] uppercase tracking-wider text-sky-500">
          Discover
        </p>
        <h2 className="font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
          My Projects
        </h2>
        <p className="text-muted-foreground md:text-[20px] sm:text-[13px] xs:text-[10px]">
          Projects that showcase my skills, creativity, and experience.
        </p>
      </div>

      <div className="flex flex-wrap justify-center -mx-3">
        {projects.slice(0, HOME_PROJECT_COUNT).map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>

      {projects.length > HOME_PROJECT_COUNT && (
        <div className="flex justify-center">
          <Button variant="outline" asChild>
            <Link to="/portfolio">View all {projects.length} projects</Link>
          </Button>
        </div>
      )}
    </section>
  );
}
