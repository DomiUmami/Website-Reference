import React, { useEffect, useMemo, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

import Header from "./header";
import Footer from "./footer";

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
export default function BlogPost() {
  const { slug } = useParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const postModules = import.meta.glob("../posts/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
  });

const posts = useMemo(() => {
  return Object.entries(postModules).map(([path, raw]) => {
    const fileSlug = path.split("/").pop().replace(".md", "");

    const { meta, content } = parseFrontmatter(raw);

    return {
      slug: fileSlug,
      content,
      meta,
    };
  });
}, [postModules]);

  const post = posts.find((p) => p.slug === slug);

const calculateReadingTime = (text) => {
  const wordsPerMinute = 200;

  const wordCount = text
    .replace(/[#_*>\-\[\]()`]/g, "")
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(wordCount / wordsPerMinute)) + " min read";
};



  // close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!post) {
    return <div>Post not found</div>;
  }

const title = post?.meta?.title || "Untitled Post";
const author = post?.meta?.author || "Unknown";
const date = post?.meta?.date || "";
const avatar = post?.meta?.avatar || "https://www.gravatar.com/avatar/?d=mp";
  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setMenuOpen(false);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title,
        url: window.location.href,
      });
    } else {
      await handleCopyLink();
    }
    setMenuOpen(false);
  };

  return (
    <div className="body">
  <Header/>
    <div className="banner"></div>
    <div className="main">
      <div className="mccontainer">

      <Link to="/blog" className="back"> ← All Posts</Link>
    <div className="blog-container-c">

      {/* ================= HEADER ================= */}
      <div className="blog-header">

      <img
        className="blog-avatar"
        src={avatar}
        alt="author"
        />

      <div className="blog-info">
        <span className="blog-author">{author}</span>

        <span className="blog-subtext">
          {date} · {calculateReadingTime(post.content)}
        </span>
      </div>

        {/* right actions */}
        <div className="blog-actions" ref={menuRef}>
          <button
            className="blog-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            >
            ⋯
          </button>

          {menuOpen && (
            <div className="blog-dropdown">
              <button onClick={handleShare}>Share</button>
              <button onClick={handleCopyLink}>Copy link</button>
            </div>
          )}
        </div>

      </div>
        </div>

      {/* ================= CONTENT ================= */}
      <div className="blog-post">
  <ReactMarkdown
    components={{
      a({ href, children }) {
        if (!href) return null;
        
        // YouTube detection
        const youtubeMatch =
        href.match(/youtu\.be\/([a-zA-Z0-9_-]+)/) ||
        href.match(/v=([a-zA-Z0-9_-]+)/);
        
        if (youtubeMatch) {
          const id = youtubeMatch[1];
          
          return (
            <div style={{ margin: "20px 0" }}>
              <iframe
                width="560"
                height="315"
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title="YouTube video"
                frameBorder="0"
                allowFullScreen
                />
            </div>
          );
        }
        
        // normal link fallback
        return (
          <a href={href} target="_blank" rel="noreferrer">
            {children}
          </a>
        );
      },
    }}
  >
    {post.content}
  </ReactMarkdown>
</div>

    </div>
          </div>
<Footer/>
          </div>
  );
}