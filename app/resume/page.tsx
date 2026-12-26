"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const experience = [
  {
    role: "Senior UI/UX Designer",
    company: "Kaabo",
    type: "Full-time",
    location: "Remote",
    period: "Nov 2023 – Aug 2025",
    description: "Leading product design for a sustainable urban mobility platform. Owning end-to-end design from discovery to delivery: user research, information architecture, interaction design, and design system stewardship.",
    bullets: [
      "Redesigned the ride-booking flow, reducing booking friction by 35% in usability testing",
      "Built and maintained a scalable design system used across iOS, Android and web surfaces",
      "Championed WCAG 2.1 accessibility standards, improving Play Store rating from 3.6 to 4.2",
      "Led weekly design critiques and mentored a junior designer to independence within 3 months",
    ],
  },
  {
    role: "Senior Product Designer",
    company: "Casava",
    type: "Full-time contract",
    location: "Lagos, Nigeria (Remote)",
    period: "2023 – 2025",
    description: "Embedded product designer on Casava's embedded insurance platform. Responsible for the full UX of claims, onboarding, and policy management flows.",
    bullets: [
      "Redesigned onboarding and claims flows, reducing drop-off by 25% within Q1 of launch",
      "Conducted contextual inquiry sessions with users across Lagos and Port Harcourt",
      "Delivered a component library and documentation adopted by 3 engineering squads",
      "Collaborated directly with the Head of Product on OKRs and feature prioritisation",
    ],
  },
  {
    role: "Product Designer",
    company: "Bitpowr",
    type: "Contract",
    location: "Remote",
    period: "Jan 2023 – Jun 2024",
    description: "Designed the consumer-facing and developer-facing interfaces for Bitpowr's crypto infrastructure platform, including wallet management, staking, and API key dashboards.",
    bullets: [
      "Designed wallet and staking UIs rated as the clearest in space in moderated user tests",
      "Simplified complex DeFi concepts into accessible flows for non-technical users",
      "Delivered annotated specs and interactive prototypes that reduced back-and-forth with engineering by 40%",
    ],
  },
  {
    role: "Senior Product Designer",
    company: "Hydrogen",
    type: "Full-time contract",
    location: "Lagos, Nigeria",
    period: "2023 – 2025",
    description: "Consumer banking product design for Hydrogen's neobank. Covered account opening, transfers, savings, and bill payments across mobile and web.",
    bullets: [
      "Achieved best handoff-to-production fidelity in the engineering lead's 8-year career",
      "Structured Figma files with component logic mirroring engineering architecture",
      "Delivered responsive web banking surfaces alongside the core mobile app",
    ],
  },
  {
    role: "Product Designer",
    company: "CredPal",
    type: "Contract",
    location: "Lagos, Nigeria",
    period: "Nov 2021 – Mar 2022",
    description: "Redesigned the buy-now-pay-later checkout flow and merchant dashboard for CredPal's consumer credit product.",
    bullets: [
      "Improved BNPL checkout conversion rate significantly post-launch",
      "Increased checkout NPS by 18 points following redesign",
      "Mentored two junior designers on the team outside the scope of the brief",
    ],
  },
  {
    role: "Product Designer",
    company: "Payfi (Techstars '23)",
    type: "Full-time",
    location: "Lagos, Nigeria",
    period: "Mar 2022 – Aug 2024",
    description: "Early product designer at Payfi, a B2B payment infrastructure startup. Covered the full product surface from onboarding to reconciliation dashboards.",
    bullets: [
      "Designed MVP to launch across mobile and web within a tight 10-week timeline",
      "Established design process and tooling (Figma, Notion, Loom) from scratch",
      "Partnered directly with founders on product strategy during Techstars accelerator",
    ],
  },
  {
    role: "UI/UX Designer",
    company: "Faramove",
    type: "Full-time",
    location: "Lagos, Nigeria",
    period: "2022 – 2024",
    description: "First product designer at Faramove, a last-mile logistics platform. Built the complete design foundation: brand identity, design system, driver app, and merchant portal.",
    bullets: [
      "Designed driver and customer apps from zero, shipped to 5,000+ users at launch",
      "Created the visual identity and brand system still in use today",
      "Ran user testing with Lagos-based drivers to validate routing and status-tracking flows",
    ],
  },
];

const education = [
  {
    degree: "MSc Artificial Intelligence and Data Science (Distinction)",
    institution: "University of Hull",
    location: "Hull, United Kingdom",
    period: "2025",
    note: "Completed",
  },
  {
    degree: "BEng, Engineering",
    institution: "University of Benin",
    location: "Benin City, Nigeria",
    period: "2013 – 2018",
    note: null,
  },
];

const skills = [
  {
    category: "Core Design",
    items: ["Product Strategy", "User Research", "Interaction Design", "Visual Design", "Prototyping", "Usability Testing", "Information Architecture", "Design Systems"],
  },
  {
    category: "Tools",
    items: ["Figma", "FigJam", "Framer", "Maze", "Zeplin", "Notion", "Jira", "Loom"],
  },
  {
    category: "Domains",
    items: ["Fintech", "Crypto / DeFi", "Mobility", "InsurTech", "eCommerce", "B2B SaaS", "Consumer Mobile"],
  },
  {
    category: "Emerging",
    items: ["AI-assisted design", "Behavioral analytics", "Accessibility (WCAG 2.1)", "Data visualisation"],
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
            Senior Product Designer with 5+ years designing fintech, mobility, crypto, and consumer products across Nigeria and the UK. I bridge the gap between product strategy and pixel-perfect execution, leading design from ambiguous problem to shipped feature. MSc Artificial Intelligence and Data Science (Distinction), University of Hull.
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
                <p className="text-xs text-white/50">{job.type} · {job.location}</p>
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
                <p className="text-sm text-white/60">{edu.institution} · {edu.location}</p>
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
