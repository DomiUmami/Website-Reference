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

export default function Archive() {
   useEffect(() => {
    document.title = "Archive | Rooted Intelligence";
  }, []);

  const archivedModules = import.meta.glob("../archived/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  });

  const archived = Object.entries(archivedModules).map(([path, raw]) => {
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

      <div className="main">
        <div className="blog-card-container">
          <div className="blog-card-row">
            {archived.map((archived) => {
              const title = archived.meta.title || "Untitled Newsletter";

              const description = archived.content
                .replace(/[#_*>\-\[\]()`]/g, "")
                .replace(/\s+/g, " ")
                .trim()
                .split(" ")
                .slice(0, 10)
                .join(" ") + "...";

              return (
                <ProjectCard
                  key={archived.slug}
                  project={{
                    name: title,
                    description,
                    url: `/archived/${archived.slug}`,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}