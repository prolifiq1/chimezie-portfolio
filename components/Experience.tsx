"use client";

import { useState } from "react";

const jobs = [
  {
    company: "Casava Insurtech",
    role: "Senior Product Designer",
    period: "Nov 2023 — Oct 2025",
    description:
      "Sole designer for a B2B insurtech dashboard. Led end-to-end design for claims, policy management, and partner portals.",
  },
  {
    company: "Kaabo (PropTech)",
    role: "Product Designer",
    period: "Oct 2024 — Oct 2025",
    description:
      "Redesigned the rental listing experience from search to onboarding, improving conversion and tenant satisfaction.",
  },
  {
    company: "BitPowr (Blockchain)",
    role: "Product Designer",
    period: "May 2022 — Jul 2023",
    description:
      "Redesigned the blockchain infrastructure dashboard. Simplified complex crypto workflows for non-technical users.",
  },
  {
    company: "Hydrogen (Fintech)",
    role: "Product Designer",
    period: "Mar 2023 — Sep 2023",
    description:
      "Designed multi-market payment flows and merchant dashboards across Africa and beyond.",
  },
  {
    company: "CredPal (Consumer Finance)",
    role: "Product Designer",
    period: "Nov 2021 — Mar 2022",
    description:
      "Designed the credit card application and repayment experience serving 350K+ users.",
  },
];

export default function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-6 md:px-10 py-24">
      <h2 className="reveal text-sm text-[var(--muted)] tracking-widest uppercase mb-12">
        Experience
      </h2>
      <div className="space-y-0">
        {jobs.map((job, i) => (
          <div
            key={i}
            className="reveal border-t border-[var(--border)] py-6 cursor-pointer"
            style={{ transitionDelay: `${i * 0.08}s` }}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-6">
                <h3 className="text-lg font-medium">{job.company}</h3>
                <span className="text-sm text-[var(--muted)]">{job.role}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-[var(--muted)] hidden md:block">
                  {job.period}
                </span>
                <span
                  className="text-xl transition-transform duration-300"
                  style={{
                    transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </div>
            </div>
            <div className={`exp-content ${openIndex === i ? "open" : ""}`}>
              <p className="text-[var(--muted)] mt-4 max-w-2xl leading-relaxed">
                {job.description}
              </p>
              <span className="text-sm text-[var(--muted)] md:hidden block mt-2">
                {job.period}
              </span>
            </div>
          </div>
        ))}
        <div className="border-t border-[var(--border)]" />
      </div>

      <div className="reveal flex flex-wrap gap-6 mt-12">
        <a
          href="https://www.linkedin.com/in/onuchukwu-joseph-589912148/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Connect on LinkedIn
          <span aria-hidden>↗</span>
        </a>
        <a
          href="/Joseph_Chimezie_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Download CV
          <span aria-hidden>↗</span>
        </a>
      </div>
    </section>
  );
}
