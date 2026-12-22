"use client";

import { useState } from "react";

const faqs = [
  {
    q: "What type of projects do you take on?",
    a: "I work on product design for web and mobile apps — from early-stage MVPs to redesigns and design systems for established products. If it's digital and needs good UX, I'm probably a good fit.",
  },
  {
    q: "What is your design process like?",
    a: "I follow a structured but flexible process: Discover, Define, Design, Test, and Deliver. Each project is different, but the goal is always the same — solve real problems with intentional design.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A focused MVP can take 4–6 weeks. A full product redesign or design system usually takes 2–4 months. I always set clear timelines upfront.",
  },
  {
    q: "Do you work with startups or only established companies?",
    a: "Both. I've designed for early-stage startups, growth-stage companies, and enterprise teams. What matters most is the problem we're solving and how committed the team is.",
  },
  {
    q: "Can you work with my development team?",
    a: "Absolutely. I work closely with engineers and deliver clean, well-documented Figma files with specs, tokens, and component libraries that make handoff seamless.",
  },
  {
    q: "What are your rates?",
    a: "I offer project-based and retainer pricing depending on scope and duration. Let's chat about your project first — book a call and we can figure out the best arrangement.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(-1);

  return (
    <section className="py-20 md:py-28 bg-[#fafbfc]">
      <div className="max-w-[800px] mx-auto px-5 md:px-8">
        <div className="reveal text-center mb-12">
          <span className="section-label justify-center mb-3">FAQ</span>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-[-0.02em] text-black leading-tight">
            Questions? Answers.
          </h2>
        </div>

        <div className="reveal space-y-0">
          {faqs.map((faq, i) => (
            <div key={i} className="border-t border-black/8">
              <button
                onClick={() => setOpenIdx(openIdx === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left group"
              >
                <span className="text-[15px] md:text-base font-medium text-black group-hover:text-[#4A90FF] transition-colors">
                  {faq.q}
                </span>
                <span
                  className="text-black/30 text-xl shrink-0 transition-transform duration-300"
                  style={{ transform: openIdx === i ? "rotate(45deg)" : "none" }}
                >
                  +
                </span>
              </button>
              <div className={`accordion-content ${openIdx === i ? "open" : ""}`}>
                <p className="text-[14px] text-black/50 pb-5 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
          <div className="border-t border-black/8" />
        </div>
      </div>
    </section>
  );
}
