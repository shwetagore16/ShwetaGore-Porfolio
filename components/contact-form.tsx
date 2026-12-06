"use client";
import { useState } from "react";
import { Check, CircleAlert, ClipboardCopy, Mail } from "lucide-react";

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const [problem, setProblem] = useState(false);
  const [fallback, setFallback] = useState("");
  async function prepare(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setProblem(false);
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const reply = String(data.get("reply") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (
      !name ||
      name.length > 80 ||
      !message ||
      message.length > 2500 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reply) ||
      reply.length > 254
    ) {
      setProblem(true);
      setStatus("Enter your name, a valid reply email and a message.");
      return;
    }
    const text = "Hello Shweta,\n\n" + message + "\n\n" + name + "\n" + reply;
    if (email) {
      window.location.href =
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent("Portfolio enquiry from " + name) +
        "&body=" +
        encodeURIComponent(text);
      setStatus("Email draft prepared. Review and send it in your email app.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Message copied. Paste it into a LinkedIn message to Shweta.");
    } catch {
      setProblem(true);
      setFallback(text);
      setStatus(
        "Your browser could not copy the draft. Select and copy the text below.",
      );
    }
  }
  return (
    <form
      className="contact-form panel"
      onSubmit={prepare}
      onChange={() => {
        setStatus("");
        setFallback("");
      }}
    >
      <h2>Prepare a message</h2>
      <p>
        {email
          ? "Create a draft in your email app. You review it before sending."
          : "Copy a message to share on LinkedIn. Direct email contact is awaiting a published address."}
      </p>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            pattern=".*\S.*"
          />
        </label>
        <label>
          Reply email
          <input
            name="reply"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          name="message"
          rows={6}
          maxLength={2500}
          required
          placeholder="What would you like to work on together?"
        />
      </label>
      <button type="submit" className="btn primary">
        {email ? <Mail size={16} /> : <ClipboardCopy size={16} />}
        {email ? "Open email draft" : "Copy message draft"}
      </button>
      <div role="status" className={status ? "form-status" : ""}>
        {status && (
          <>
            {problem ? <CircleAlert size={16} /> : <Check size={16} />}
            {status}
          </>
        )}
      </div>
      {fallback && (
        <label>
          Message draft
          <textarea
            rows={6}
            readOnly
            value={fallback}
            onFocus={(e) => e.target.select()}
          />
        </label>
      )}
    </form>
  );
}
