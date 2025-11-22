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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visiblePosts.map((post) => (
          <article key={post.id} className="card bg-base-100 border border-base-200 shadow-sm">
            <div className="card-body">
              <div className="flex items-center justify-between text-xs text-base-content/60">
                <span className="badge badge-outline badge-xs">{post.category}</span>
                <span>{post.date}</span>
              </div>
              <h2 className="card-title text-lg mt-1">{post.title}</h2>
              <p className="text-sm text-base-content/75">{post.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
