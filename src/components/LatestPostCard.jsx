import React from "react";
import ProjectCard from "./LatestProjectCard";

import "../styles/blog.css";

function parseFrontmatter(raw) {
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*/);

  if (!match) {
    return { meta: {}, content: raw };
  }

  const frontmatter = match[1];
  const content = raw.replace(match[0], "").trim();

  const meta = {};

  frontmatter.split("\n").forEach((line) => {
    const idx = line.indexOf(":");
    if (idx === -1) return;

    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();

    meta[key] = value;
  });

  return { meta, content };
}

export default function LatestBlogCard() {
  const postModules = import.meta.glob("../posts/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  });

  const posts = Object.entries(postModules).map(([path, raw]) => {
    const slug = path.split("/").pop().replace(".md", "");

    const { meta, content } = parseFrontmatter(raw);

    return {
      slug,
      meta,
      content,
    };
  });

  const latestPost = posts.sort(
    (a, b) => new Date(b.meta.date) - new Date(a.meta.date)
  )[0];

  if (!latestPost) return null;

  const description =
    latestPost.content
      .replace(/[#_*>\-\[\]()`]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .split(" ")
      .slice(0, 50)
      .join(" ") + "...";

  return (
   
    <div className="latest-blog-card-container">
      <p className="content-title-container">Latest Blog Post</p>
    <ProjectCard
      project={{
        name: latestPost.meta.title || "Latest Blog Post",
        description,
        url: `/blog/${latestPost.slug}`,
      }}
        />
    </div>
    
  );
}