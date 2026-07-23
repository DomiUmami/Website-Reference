import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("loading");

    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    if (res.ok) {
      setStatus("success");
      setEmail("");
    } else {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

  <input
    type="text"
    name="company"
    style={{ display: "none" }}
    tabIndex="-1"
    autoComplete="off"
    onChange={(e) => setHoney(e.target.value)}
  />

      <button className="submitbtn" type="submit">
        {status === "loading" ? "Subscribing..." : "Subscribe"}
      </button>

      {status === "success" && <p className="success">Thank you for subscribing!</p>}
      {status === "error" && <p className="error">Something went wrong.</p>}
    </form>
  );
}