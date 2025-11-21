"use client";

import { useState } from "react";

const POSTS = [
  {
    id: 1,
    title: "Getting Started with Next.js App Router",
    category: "Next.js",
    date: "August 2025",
    summary: "Understand nested layouts, page conventions, and Server vs Client Components.",
  },
  {
    id: 2,
    title: "Building Clean Responsive UIs with DaisyUI",
    category: "UI",
    date: "September 2025",
    summary: "Combine semantic DaisyUI component classes with Tailwind CSS utility spacing.",
  },
  {
    id: 3,
    title: "Optimizing Google Fonts in Next.js 14",
    category: "Performance",
    date: "October 2025",
    summary: "Self-host Inter subsets automatically with next/font for zero layout shift.",
  },
];

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "Next.js", "UI", "Performance"];
  const visiblePosts = selectedCategory === "All"
    ? POSTS
    : POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Engineering Blog</h1>
        <div className="join">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm join-item ${selectedCategory === cat ? "btn-primary" : "btn-ghost border border-base-300"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
