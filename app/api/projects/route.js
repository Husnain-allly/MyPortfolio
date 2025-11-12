import { NextResponse } from "next/server";
import projectsData from "@/data/projects.json"; // adjust if your file path is different

export async function GET() {
  try {
    // Return all projects from JSON
    return NextResponse.json({ projects: projectsData });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to load project data" },
      { status: 500 }
    );
  }
}
