"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Skeleton } from "@/Components/ui/skeleton";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";

/* ---------- SkeletonCard ---------- */
function SkeletonCard() {
  return (
    <div className="flex flex-col space-y-3 mx-5">
      <Skeleton className="h-[40px] w-[250px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-[150px] w-[250px]" />
      </div>
    </div>
  );
}

/* ---------- BlogCard ---------- */
function BlogCard({ date, title, description, badges = [], first, last }) {
  const [hovered, setHovered] = useState(false);
  const slug = title.replace(/\s+/g, "-").toLowerCase();

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex basis-1/3 gap-5"
    >
      <Link href={`/blogs/${slug}`} className="w-full">
        <Card
          className={`bg-transparent border-x-0 md:border-x lg:border-x ${
            first ? "md:border-l-0 lg:border-l-0" : ""
          } ${last ? "md:border-r-0 lg:border-r-0" : ""} rounded-none border-y-0 dark:hover:bg-[#2e2e33] hover:bg-gray-200 cursor-pointer transition-all duration-200`}
        >
          <CardHeader className="flex flex-row items-center">
            <CardTitle
              className={`text-xl font-bold ${hovered ? "underline" : ""}`}
            >
              {title}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <CardDescription>{date}</CardDescription>

            <div className="flex gap-3 flex-wrap">
              {badges.map((badge, index) => (
                <CardDescription
                  className="text-sm font-bold"
                  key={index}
                >
                  #{badge}
                </CardDescription>
              ))}
            </div>

            <CardDescription>{description}</CardDescription>
          </CardContent>
        </Card>
      </Link>
    </div>
  );
}

/* ---------- Main Component ---------- */
export default function HomeBlogs() {
  const [loading, setLoading] = useState(false);

  const blogs = [
    {
      title: "Introduction to JavaScript",
      date: "Sun Oct 01 2023",
      badges: ["JavaScript", "Beginner", "Guide"],
      description:
        "A beginner's guide to JavaScript for everyone to get a starter in the language.",
    },
    {
      title: "Understanding Asynchronous JavaScript",
      date: "Fri Sep 15 2023",
      badges: ["JavaScript", "Asynchronous", "Programming"],
      description: "Learn about asynchronous programming in JavaScript.",
    },
    {
      title: "Mastering React",
      date: "Sun Aug 20 2023",
      badges: ["React", "Advanced", "Web Dev"],
      description:
        "Advanced concepts in React for building complex applications.",
    },
  ];

  return (
    <section className="z-0 flex flex-col mb-10 mt-10">
      <div className="z-0">
        <p className="sm:text-[18px] text-[14px] uppercase tracking-wider">
          Read
        </p>
        <p className="font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">
          My Blog
        </p>
        <p className="text-muted-foreground md:text-[20px] sm:text-[13px] xs:text-[10px] text-[10px]">
          To gain insights on problem solving and information on latest tech
          trends.
        </p>
      </div>

      <div className="flex flex-col md:flex-row lg:flex-row my-10 items-center justify-center">
        {loading
          ? [0, 1, 2].map((index) => <SkeletonCard key={index} />)
          : blogs.map((blog, index) => (
              <BlogCard
                key={index}
                {...blog}
                first={index === 0}
                last={index === blogs.length - 1}
              />
            ))}
      </div>
    </section>
  );
}
