"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const experience = [
  {
    role: "Senior Product Designer",
    company: "Casava",
    type: "",
    location: "Lagos, Nigeria · Hybrid",
    period: "Nov 2023 – Oct 2025",
    description: "Consumer microinsurance. Sole designer who conceptualised and shipped the entire consumer product suite from zero, including Bloom and Nectar, the fastest-adopted products in the portfolio.",
    bullets: [
      "Designed microinsurance journeys for customers who had never held insurance of any kind, rebuilding the flow around what users believed was happening rather than around the policy document",
      "Built the design system from scratch: components, typography, tokens, illustrations and micro-interactions",
      "Led discovery, competitive benchmarking and ideation workshops with low-income user segments, and shipped regulator-approved flows alongside engineers and compliance colleagues",
    ],
  },
  {
    role: "Product Designer",
    company: "Kaabo",
    type: "",
    location: "Los Angeles · Remote",
    period: "Oct 2024 – Oct 2025",
    description: "Rental payments and matching for international students without a United States credit score.",
    bullets: [
      "Reduced average rental application time by 40% by redesigning the renter profile and landlord matching flow",
      "Improved the landlord dashboard, automating property management workflows and cutting administrative overhead by 30%",
      "Ran usability testing with two stakeholder groups whose interests were partly opposed, iterating on observed behaviour rather than stated preference",
    ],
  },
  {
    role: "Product Designer",
    company: "Faramove",
    type: "",
    location: "Lagos, Nigeria · Remote",
    period: "May 2023 – Aug 2025",
    description: "Logistics. Founded and led the organisation's first design system, serving six or more products and cutting handoff time by 40%.",
    bullets: [
      "Secured adoption from teams that did not report to me through documentation, open critique and persistent follow-up",
      "Improved implementation efficiency by 55% by standardising reusable interface patterns, and cut product development time by 30% through tighter design and engineering collaboration",
      "Drove a 40% increase in user engagement through iterative redesign of booking and tracking flows",
    ],
  },
  {
    role: "Senior Product Designer",
    company: "Hydrogen",
    type: "Contract",
    location: "Lagos, Nigeria",
    period: "Mar 2023 – Sep 2023",
    description: "Regulated payments. Owned the experience for a payments platform expanding into more than ten international markets, balancing local payment behaviour against one coherent product.",
    bullets: [
      "Designed the Terminal Management System and the HydrogenPay point-of-sale experience",
      "Architected a multi-product design system spanning web and mobile",
      "Presented rationale and evidence to senior leadership and secured sign-off under tight delivery timelines",
    ],
  },
  {
    role: "Product Designer",
    company: "Bitpowr (500 Global F'22)",
    type: "",
    location: "Delaware",
    period: "May 2022 – Jul 2023",
    description: "Delivered a full redesign of blockchain infrastructure tooling for business users: wallet management, transaction monitoring and decentralised finance tooling for teams without blockchain expertise.",
    bullets: [
      "Churn fell 25% and adoption reached 79% within three months",
      "Organic search traffic rose 25% and mobile session duration 20%",
      "Designed and launched a staking feature projected to drive 16% or more revenue growth",
    ],
  },
  {
    role: "Product Designer",
    company: "Payfi (Techstars '23)",
    type: "",
    location: "Toronto",
    period: "Feb 2022 – Dec 2024",
    description: "Consumer lending and payments. Owned end-to-end design of the mobile and web application, contributing to the company's Techstars 2023 acceptance.",
    bullets: [
      "Designed onboarding, transaction and dashboard flows optimised for simplicity in a regulated consumer lending and payments context",
    ],
  },
  {
    role: "Product Designer",
    company: "CredPal",
    type: "",
    location: "Lagos, Nigeria",
    period: "Nov 2021 – Mar 2022",
    description: "Consumer credit. Joined as lead designer at an early-stage fintech with no prior design infrastructure and full experience ownership.",
    bullets: [
      "Designed the credit card and cash wallet experience end to end",
      "Established the components, flows and patterns that subsequent designers scaled on",
    ],
  },
];

const education = [
  {
    degree: "MSc Artificial Intelligence and Data Science (Distinction)",
    institution: "University of Hull",
    location: "United Kingdom",
    period: "2025 – 2026",
    note: "Completed",
  },
  {
    degree: "UI and UX Design Certificate",
    institution: "Interaction Design Foundation",
    location: "",
    period: "2021 – 2022",
    note: null,
  },
  {
    degree: "BEng Petroleum Engineering (2:1 Honours)",
    institution: "University of Benin",
    location: "Nigeria",
    period: "2015 – 2021",
    note: null,
  },
];

const skills = [
  {
    category: "Core Design",
    items: ["End-to-end Experience Ownership", "Information Architecture", "Interface Design", "Design Systems", "User Research", "Usability Testing", "Stakeholder Workshops"],
  },
  {
    category: "Tools",
    items: ["Figma", "FigJam", "Maze", "UserTesting", "Notion", "Jira"],
  },
  {
    category: "Accessibility",
    items: ["WCAG 2.1 AA", "Screen reader testing", "Accessible components", "GOV.UK Design System"],
  },
  {
    category: "Analytics",
    items: ["Python", "SQL", "Power BI"],
  },
];

export default function ResumePage() {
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

  return (
    <div className="bg-[var(--bg)] min-h-screen">
      <Nav />

      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-12">
        <div className="md:flex md:items-end md:justify-between gap-8">
          <div>
            <h1 className="hero-line hero-line-2 text-[clamp(40px,10vw,120px)] font-black leading-[0.9] tracking-[-0.03em] text-white mb-4">
              RÉSUMÉ
            </h1>
            <p className="hero-line hero-line-3 text-lg text-white/60">
              Senior Product Designer · United Kingdom
            </p>
          </div>
          <div className="hero-line hero-line-4 mt-8 md:mt-0 flex flex-wrap gap-3">
            <a
              href="mailto:prolifiqmexie@gmail.com"
              className="text-sm text-white/70 border border-white/25 rounded-full px-5 py-2.5 hover:border-white/40 hover:text-white transition-colors"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/onuchukwu-joseph-589912148"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/70 border border-white/25 rounded-full px-5 py-2.5 hover:border-white/40 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <button
              onClick={() => window.print()}
              className="text-sm font-medium text-black bg-white rounded-full px-5 py-2.5 hover:bg-white/85 transition-colors"
            >
              Download PDF
            </button>
          </div>
        </div>

        {/* Profile */}
        <div className="hero-line hero-line-5 mt-12 border-t border-white/15 pt-10">
          <h2 className="text-lg text-white/50 mb-6">profile.</h2>
          <p className="text-lg md:text-xl italic text-justified leading-relaxed text-white max-w-3xl">
            Senior Product Designer with five years in regulated financial services, where a confusing interface is a compliance problem and not only a usability one. I design for comprehension first, because in fintech the hard problem is almost never the interface. MSc in Artificial Intelligence and Data Science with Distinction, University of Hull.
          </p>
        </div>
      </div>

      {/* Experience */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="text-lg text-white/50 mb-12">experience.</h2>

        <div className="space-y-14">
          {experience.map((job, i) => (
            <div
              key={i}
              className="reveal md:grid md:grid-cols-[200px_1fr] gap-10"
              style={{ transitionDelay: `${Math.min(i * 0.08, 0.4)}s` }}
            >
              <div className="mb-3 md:mb-0">
                <p className="text-sm text-white/50">{job.period}</p>
                <p className="text-xs text-white/50">{[job.type, job.location].filter(Boolean).join(" · ")}</p>
              </div>
              <div>
                <div className="flex items-baseline gap-3 mb-3 flex-wrap">
                  <h3 className="font-bold text-white text-lg">{job.role}</h3>
                  <span className="text-sm text-white/60">@ {job.company}</span>
                </div>
                <p className="text-sm italic text-white/70 leading-relaxed mb-4">{job.description}</p>
                <ul className="space-y-2">
                  {job.bullets.map((bullet, b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-white">
                      <span className="mt-0.5 text-white/50 flex-shrink-0">—</span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="text-lg text-white/50 mb-12">education.</h2>

        <div className="space-y-8">
          {education.map((edu, i) => (
            <div
              key={i}
              className="reveal md:grid md:grid-cols-[200px_1fr] gap-10"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-baseline gap-3 mb-2 md:mb-0">
                <p className="text-sm text-white/50">{edu.period}</p>
                {edu.note && (
                  <span className="text-xs text-black bg-white rounded-full px-3 py-0.5">
                    {edu.note}
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">{edu.degree}</h3>
                <p className="text-sm text-white/60">{[edu.institution, edu.location].filter(Boolean).join(" · ")}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="text-lg text-white/50 mb-12">skills & tools.</h2>

        <div className="reveal grid md:grid-cols-2 gap-6">
          {skills.map((group) => (
            <div key={group.category} className="bg-surface rounded-2xl p-8">
              <p className="text-sm text-white/50 mb-4">{group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm text-white border border-white/15 rounded-full px-4 py-1.5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
