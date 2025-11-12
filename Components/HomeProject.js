"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/Components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import projects from "../data/projects";
import ghIcon from "../public/gh-icon.png"; // GitHub logo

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
          <CardTitle className={`font-bold text-lg ${hovered ? "underline" : ""}`}>
            {title}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-2 p-4">
          <CardDescription className="text-sm text-muted-foreground">
            {description}
          </CardDescription>

          <div className="flex flex-wrap gap-2 mt-2">
            {techStack.map((tech, index) => (
              <Badge key={index} variant="secondary" className="text-sm">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex justify-between mt-auto p-4">
          {demoUrl && (
            <Link href={demoUrl} target="_blank">
              <Button variant="outline" size="sm">
                View Demo
              </Button>
            </Link>
          )}

          {githubUrl && (
            <Link href={githubUrl} target="_blank">
              <Button className="rounded-full w-fit p-0 h-fit bg-white">
                <Image src={ghIcon} alt="GitHub" width={24} height={24} />
              </Button>
            </Link>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function HomeProject() {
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
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}
