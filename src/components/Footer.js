import React, { useState } from "react";
import Layout from "./Layout";
import { GithubIcon, LinkArrow } from "./Icons";
import { siteConfig } from "@/data/portfolio";

const Footer = () => {
  const [copiedField, setCopiedField] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [formNotice, setFormNotice] = useState("");

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 2000);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const cleanSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim() || "Visitor"}`;
    const bodyLines = [
      senderName.trim() ? `Name: ${senderName.trim()}` : "",
      "",
      message.trim(),
    ].filter(Boolean);
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    window.location.href = mailtoUrl;
    setFormNotice("Opening your email client...");
    setTimeout(() => setFormNotice(""), 4000);
  };

  return (
    <footer
      id="contact"
      className="w-full border-t-2 border-solid border-dark font-medium text-base dark:text-light dark:border-light"
    >
      <Layout className="py-10 lg:py-8">
        <div className="grid grid-cols-3 gap-8 items-start lg:grid-cols-1">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-bold">{siteConfig.brandName}</h3>
            <p className="text-sm text-dark/75 dark:text-light/75">
              {siteConfig.role}
            </p>
            <p className="text-sm text-dark/75 dark:text-light/75">
              {siteConfig.location}
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline underline-offset-2 hover:text-primary dark:hover:text-primaryDark"
              >
                {siteConfig.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(siteConfig.email, "email")}
                className="px-2 py-0.5 text-xs rounded border border-dark/30 dark:border-light/30 hover:bg-dark hover:text-light dark:hover:bg-light dark:hover:text-dark transition"
              >
                {copiedField === "email" ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={siteConfig.phoneHref}
                className="underline underline-offset-2 hover:text-primary dark:hover:text-primaryDark"
              >
                {siteConfig.phone}
              </a>
              <button
                type="button"
                onClick={() => handleCopy(siteConfig.phone, "phone")}
                className="px-2 py-0.5 text-xs rounded border border-dark/30 dark:border-light/30 hover:bg-dark hover:text-light dark:hover:bg-light dark:hover:text-dark transition"
              >
                {copiedField === "phone" ? "Copied!" : "Copy"}
              </button>
            </div>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 w-fit hover:text-primary dark:hover:text-primaryDark"
            >
              <GithubIcon className="w-5" />
              <span>github.com/AZGUIRyassine</span>
            </a>

            <div className="flex flex-col gap-1 pt-1">
              <span className="text-xs font-semibold uppercase tracking-wide text-dark/70 dark:text-light/70">
                CVs
              </span>
              {siteConfig.resumes.map((resume) => (
                <a
                  key={resume.url}
                  href={resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={resume.fileName}
                  className="inline-flex items-center gap-1.5 w-fit underline underline-offset-2 hover:text-primary dark:hover:text-primaryDark"
                >
                  <span>{resume.label}</span>
                  <LinkArrow className="w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-end lg:items-start gap-3">
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-dark text-light dark:bg-light dark:text-dark border border-transparent hover:bg-light hover:text-dark hover:border-dark dark:hover:bg-dark dark:hover:text-light dark:hover:border-light transition"
            >
              {showForm ? "Hide Contact Form" : "Send a Message"}
            </button>
            <span className="text-xs text-dark/70 dark:text-light/70">
              {new Date().getFullYear()} &copy; {siteConfig.brandName}. All Rights Reserved.
            </span>
          </div>
        </div>

        {showForm ? (
          <form
            onSubmit={handleFormSubmit}
            className="mt-8 p-6 rounded-2xl border border-dark/20 dark:border-light/20 bg-light dark:bg-dark grid grid-cols-2 gap-4 md:grid-cols-1"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="contact-name" className="text-xs font-semibold uppercase tracking-wide">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Jane Doe"
                className="px-3 py-2 text-sm rounded-lg border border-dark/30 dark:border-light/30 bg-transparent focus:outline-none focus:border-primary dark:focus:border-primaryDark"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="contact-subject" className="text-xs font-semibold uppercase tracking-wide">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship / Security Engineering Opportunity"
                className="px-3 py-2 text-sm rounded-lg border border-dark/30 dark:border-light/30 bg-transparent focus:outline-none focus:border-primary dark:focus:border-primaryDark"
              />
            </div>
            <div className="flex flex-col gap-1 col-span-2 md:col-span-1">
              <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wide">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="px-3 py-2 text-sm rounded-lg border border-dark/30 dark:border-light/30 bg-transparent focus:outline-none focus:border-primary dark:focus:border-primaryDark"
              />
            </div>
            <div className="col-span-2 md:col-span-1 flex items-center gap-4 flex-wrap">
              <button
                type="submit"
                className="px-5 py-2 text-sm font-semibold rounded-lg bg-primary text-light dark:bg-primaryDark dark:text-dark hover:opacity-90 transition"
              >
                Compose Email
              </button>
              {formNotice ? (
                <span className="text-xs text-primary dark:text-primaryDark font-medium">
                  {formNotice}
                </span>
              ) : null}
            </div>
          </form>
        ) : null}
      </Layout>
    </footer>
  );
};

export default Footer;
