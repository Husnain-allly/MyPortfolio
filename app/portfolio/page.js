"use client";

import React, { useState, useEffect } from "react";
import { Skeleton } from "@/Components/ui/skeleton";
import { ContentLayout } from "@/Components/admin-panel/content-layout";
import { Card, CardContent, CardDescription, CardTitle } from "@/Components/ui/card";
import axios from "axios";
import Link from "next/link";

/* SkeletonCard component */
function SkeletonCard() {
  return (
    <Card className="w-full p-6 mb-5">
      <CardContent className="flex flex-col gap-3">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-5 w-1/3" />
      </CardContent>
    </Card>
  );
}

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
function ProjectCard({ title, description, techStack, githubUrl, demoUrl }) {
  return (
    <Card className="w-full p-6 border rounded-xl shadow-md hover:shadow-lg transition">
      <CardContent className="flex flex-col gap-3">
        <CardTitle className="text-3xl font-bold">{title}</CardTitle>
        <CardDescription className="text-lg">{description}</CardDescription>

        <div className="flex flex-wrap gap-2 mt-2">
          {techStack?.map((tech, idx) => (
            <span
              key={idx}
              className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-row gap-5 mt-3">
          {githubUrl && (
            <Link
              href={githubUrl}
              target="_blank"
              className="text-blue-600 hover:underline font-semibold"
            >
              GitHub Repo
            </Link>
          )}

          {demoUrl && demoUrl.trim() !== "" && (
            <Link
              href={demoUrl}
              target="_blank"
              className="text-green-600 hover:underline font-semibold"
            >
              Live Demo
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/* Projects list */
function Projects() {
  const [projectData, setProjectData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProjectData = async () => {
      try {
        const response = await axios.get("/api/projects");
        setProjectData(response.data.projects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    getProjectData();
  }, []);

  return (
    <section className="my-10 flex flex-col gap-6">
      {loading
        ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
        : projectData.map((project, i) => <ProjectCard key={i} {...project} />)}
    </section>
  );
}

/* Main page */
export default function Portfolio() {
  return (
    <ContentLayout pathname="Portfolio">
      <HeroSection />
      <Projects />
    </ContentLayout>
  );
}
