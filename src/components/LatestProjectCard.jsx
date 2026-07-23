import React from "react";
import { Link } from "react-router-dom";

import "../styles/blog.css";

export default function ProjectCard({ project }) {
  return (
    <Link to={project.url} className="latest-blog-card">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
    </Link>
  );
}