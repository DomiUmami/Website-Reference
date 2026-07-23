import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const requests = new Map();

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const data = req.body; // ✅ FIXED

  const {
    firstName,
    lastName,
    email,
    phoneNumber,
    problem,
    solution,
    toolsUsed,
    deliverables,
    startDate,
    completionDate,
    budget,
    additionalInfo,
  } = data || {};

  //----------------------------------------------------------
      const { website } = req.body || {};

  // 🚫 bot detected
  if (website && website.length > 0) {
    return res.status(400).json({ error: "Spam detected" });
  }
  //----------------------------------------------------------

  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket?.remoteAddress ||
    "unknown";

  const now = Date.now();
  const windowTime = 60 * 1000; // 1 minute
  const limit = 5; // max requests per minute

  const userRequests = requests.get(ip) || [];

  const recentRequests = userRequests.filter(
    (timestamp) => now - timestamp < windowTime
  );

  if (recentRequests.length >= limit) {
    return res.status(429).json({ error: "Too many requests" });
  }

  recentRequests.push(now);
  requests.set(ip, recentRequests);

  const escape = (str = "") =>
    String(str).replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[m]));

  // ✅ validation
  if (!email || !firstName) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    await resend.emails.send({
      from: "Rooted Intelligence <onboarding@resend.dev>",
      to: process.env.CLIENT_EMAIL,
      reply_to: `${firstName} ${lastName} <${email}>`,
      subject: "Custom Development and Consulting",
      html: `
        <h2>New Consultation</h2>

        <p><b>Name:</b> ${escape(firstName)} ${escape(lastName)}</p>
        <p><b>Email:</b> ${escape(email)}</p>
        <p><b>Phone:</b> ${escape(phoneNumber)}</p>

        <p><b>What problem are you trying to solve?</b> ${escape(problem)}</p>
        <p><b>What workflows, tasks, or processes should this solution support?</b> ${escape(solution)}</p>
        <p><b>Do you currently use any tools, software, or data sources that this project needs to integrate with?</b> ${escape(toolsUsed)}</p>

        <p><b>What format(s) are expected as deliverables?</b> ${
          Array.isArray(deliverables)
            ? escape(deliverables.join(", "))
            : escape(deliverables)
        }</p>

        <p><b>Start Date:</b> ${escape(startDate)}</p>
        <p><b>Completion Date:</b> ${escape(completionDate)}</p>
        <p><b>Budget:</b> ${escape(budget)}</p>

        <p><b>Additional Notes:</b> ${escape(additionalInfo)}</p>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}