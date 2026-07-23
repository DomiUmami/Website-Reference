import React from "react";
import ProjectCard from "../components/ProjectCard";
import { useEffect, useRef } from "react";


import "../styles/website.css";
import "../styles/blog.css";

import Header from "../components/header";
import Footer from "../components/footer";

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

export default function BlogPage() {
   useEffect(() => {
    document.title = "Blogs | Rooted Intelligence";
  }, []);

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

  return (
    <div className="body">
      <Header />
      <div className="banner"></div>

      <main className="main">
        <div className="mccontainer">
        <div className="blog-card-container">
          <div className="blog-card-row">
            {posts.map((post) => {
              const title = post.meta.title || "Untitled Post";
              
              const description = post.content
              .replace(/[#_*>\-\[\]()`]/g, "")
              .replace(/\s+/g, " ")
              .trim()
              .split(" ")
              .slice(0, 10)
              .join(" ") + "...";
              
              return (
                <ProjectCard
                key={post.slug}
                project={{
                  name: title,
                  description,
                  url: `/blog/${post.slug}`,
                }}
                />
              );
            })}
          </div>
        </div>
      </div>
            </main>

      <Footer />
    </div>
  );
}