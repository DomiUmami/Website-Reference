import { useState } from "react";
import "../styles/newsletterwidget.css";

export default function NewsletterEmbed() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Tab */}
      <button
        className={`newsletter-tab ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        Newsletter
      </button>

      {/* Slide-out Panel */}
      <div className={`newsletter-panel ${open ? "open" : ""}`}>
        <button
          className="newsletter-close"
          onClick={() => setOpen(false)}
        >
          ×
        </button>

        <iframe
          src="https://share-na2.hsforms.com/2NjCoK-wjQ2yX3uZ9WjKfEw42n19q"
          title="Newsletter Signup"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: "none" }}
        />
      </div>
    </>
  );
}