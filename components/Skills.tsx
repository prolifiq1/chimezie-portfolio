"use client";

const skillGroups = [
  {
    category: "Core Design",
    skills: [
      "End-to-end UX ownership",
      "Conversion-focused UI",
      "Design system creation & governance",
      "UX audits & benchmarking",
      "Information architecture",
      "User research & synthesis",
      "Stakeholder workshops",
      "WCAG 2.1 AA accessibility",
    ],
  },
  {
    category: "Tools",
    skills: [
      "Figma (Advanced)",
      "Components & variants",
      "Auto-layout & prototyping",
      "Design tokens",
      "FigJam",
      "Maze / Usertesting",
      "Notion",
      "Jira",
    ],
  },
  {
    category: "Domains",
    skills: [
      "Fintech",
      "Insurtech",
      "Logistics & SaaS",
      "DeFi / Web3",
      "PropTech",
      "Mobile-first design",
      "Regulated products",
      "Multi-market UX",
    ],
  },
  {
    category: "Emerging",
    skills: [
      "AI product design",
      "Data science (MSc)",
      "Behavioural analytics",
      "CRO & optimisation",
      "Agile / Sprint workflows",
      "Design-engineering collaboration",
    ],
  },
];

export default function Skills() {
  return (
    <section
      className="py-28 md:py-36 bg-ink text-white"
      id="skills"
    >
      <div className="max-w-[1600px] mx-auto px-8 md:px-16">
        {/* Section label */}
        <p className="reveal font-mono text-xs uppercase tracking-widest text-white/40 mb-12">
          04 / Skills & Expertise
        </p>

        <h2 className="reveal text-4xl md:text-5xl font-bold tracking-tight mb-16 text-white">
          What I bring
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillGroups.map((group, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1}`}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-white/40 mb-5">
                {group.category}
              </p>
              <ul className="space-y-2.5">
                {group.skills.map((skill, j) => (
                  <li
                    key={j}
                    className="text-sm text-white/80 flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="reveal mt-20 pt-12 border-t border-white/10">
          <blockquote className="text-2xl md:text-3xl font-light italic text-white/70 max-w-3xl leading-relaxed">
            "My approach: deep user research → clear information architecture →
            high-fidelity Figma UI → tight engineering collaboration →
            measurable results."
          </blockquote>
          <p className="font-mono text-xs text-white/30 mt-4">
            - Onuchukwu (Chimezie) Joseph
          </p>
        </div>
      </div>
    </section>
  );
}
