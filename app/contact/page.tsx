"use client";

import { useEffect, useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText("prolifiqmexie@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[var(--bg)] min-h-screen">
      <Nav />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-16">
        <h1 className="hero-line hero-line-2 text-[clamp(40px,10vw,120px)] font-black leading-[0.9] tracking-[-0.03em] text-white mb-10">
          SHOOT A
          <br />
          REQUEST
        </h1>

        <button
          onClick={copyEmail}
          className="hero-line hero-line-3 group flex items-center gap-3 mb-12"
        >
          <span className="text-base md:text-lg text-white">
            prolifiqmexie@gmail.com
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-white/60 group-hover:text-white transition-colors"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
          </svg>
          {copied && (
            <span className="text-xs text-white/60">Copied!</span>
          )}
        </button>

        <form
          action="mailto:prolifiqmexie@gmail.com"
          method="get"
          className="hero-line hero-line-4 space-y-4 max-w-3xl"
        >
          <input
            type="text"
            name="from"
            placeholder="Your Name"
            className="w-full bg-surface rounded-xl px-6 py-5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-shadow"
            required
          />
          <input
            type="email"
            name="subject"
            placeholder="Your Email"
            className="w-full bg-surface rounded-xl px-6 py-5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-shadow"
          />
          <textarea
            name="body"
            rows={5}
            placeholder="Your Masterpiece Starts Here"
            className="w-full bg-surface rounded-xl px-6 py-5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40 transition-shadow resize-none"
            required
          />
          <button
            type="submit"
            className="w-full bg-white text-black text-sm font-medium py-5 rounded-xl hover:bg-white/85 transition-colors"
          >
            Send It!
          </button>
          <p className="text-xs text-white/50 text-center">
            Opens your email client
          </p>
        </form>
      </div>

      <Footer />
    </div>
  );
}
