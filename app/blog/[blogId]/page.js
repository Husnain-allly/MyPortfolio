import React from "react";
import { notFound } from "next/navigation";

const blogs = [
  {
    title: "Introduction to JavaScript",
    date: "Sun Oct 01 2023",
    badges: ["JavaScript", "Beginner", "Guide"],
    description: "A beginner's guide to JavaScript for everyone to get a starter in the language.",
    content: `
      JavaScript is one of the core technologies of the web, alongside HTML and CSS.
      It's used to make websites interactive and dynamic.
      In this blog, we’ll go through its history, importance, and how you can start learning it today.
    `,
  },
  {
    title: "Understanding Asynchronous JavaScript",
    date: "Fri Sep 15 2023",
    badges: ["JavaScript", "Asynchronous", "Programming"],
    description: "Learn about asynchronous programming in JavaScript.",
    content: `
      Asynchronous programming allows JavaScript to perform long network requests
      without blocking the main thread. Learn about callbacks, promises, and async/await.
    `,
  },
  {
    title: "Mastering React",
    date: "Sun Aug 20 2023",
    badges: ["React", "Advanced", "Web Dev"],
    description: "Advanced concepts in React for building complex applications.",
    content: `
      React is a library for building user interfaces.
      In this guide, we’ll explore React hooks, context, and performance optimization techniques.
    `,
  },
];

export default function BlogPage({ params }) {
  const { slug } = params;
  const blog = blogs.find(
    (b) => b.title.replace(/\s+/g, "-").toLowerCase() === slug
  );

  if (!blog) return notFound();

  return (
    <section className="max-w-4xl mx-auto my-10 px-4">
      <h1 className="text-4xl font-bold mb-3">{blog.title}</h1>
      <p className="text-gray-500 mb-5">{blog.date}</p>

      <div className="flex gap-3 mb-5 flex-wrap">
        {blog.badges.map((badge, i) => (
          <span
            key={i}
            className="bg-gray-200 text-gray-800 text-sm px-3 py-1 rounded-full"
          >
            #{badge}
          </span>
        ))}
      </div>

      <p className="text-lg leading-relaxed whitespace-pre-line">
        {blog.content.trim()}
      </p>
    </section>
  );
}
