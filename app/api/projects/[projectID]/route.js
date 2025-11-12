import { NextResponse } from "next/server";
import projectsData from "@/data/projects.json";

export async function GET(request, { params }) {
  const { projectID } = params;

  // find project by index or slug
  const project = projectsData[projectID] || null;

  if (!project) {
    return NextResponse.json({ message: "Project not found" }, { status: 404 });
  }

  return NextResponse.json(project);
}
