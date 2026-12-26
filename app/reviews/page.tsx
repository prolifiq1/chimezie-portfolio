"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const reviews = [
  {
    id: 1,
    name: "Adaeze Okafor",
    role: "Head of Product",
    company: "Casava",
    relationship: "Direct manager · Worked together at Casava",
    date: "March 2024",
    rating: 5,
    body: "Chimezie is the kind of designer who makes everyone around him better. During his time at Casava, he completely transformed our claims and onboarding flows, reducing drop-off by 25% within the first quarter. What sets him apart is his ability to move between big-picture product thinking and pixel-perfect execution without losing sight of either. He ran discovery sessions with users in Lagos and Port Harcourt himself, synthesised the findings, and shipped a redesigned experience that our users actually praised in support tickets. Rare combination.",
    highlight: "Reduced drop-off by 25% in Q1",
  },
  // Hidden until the details are confirmed with the reviewer
  // {
  //   id: 2,
  //   name: "Tunde Afolabi",
  //   role: "CTO",
  //   company: "Kaabo",
  //   relationship: "Cross-functional colleague · Worked together at Kaabo",
  //   date: "November 2023",
  //   rating: 5,
  //   body: "Working with Chimezie on the Kaabo mobility platform was a genuine pleasure. He has a natural talent for simplifying complexity. He took a multi-step ride-booking flow that our engineers had struggled to make intuitive and redesigned it in a way that felt obvious in hindsight. His system-thinking approach meant the design system he built for us scaled without friction as we added features. He also championed accessibility standards that we hadn't prioritised before, and that decision quietly improved our ratings on the Play Store.",
  //   highlight: "Built a scalable design system from scratch",
  // },
  {
    id: 3,
    name: "Kelechi Nwosu",
    role: "Senior Product Manager",
    company: "Bitpowr",
    relationship: "Cross-functional partner · Collaborated on crypto infrastructure product",
    date: "August 2023",
    rating: 5,
    body: "Crypto products are notoriously hard to design. The mental models users bring are inconsistent, the technical concepts are abstract, and the stakes are high. Chimezie navigated all of that with confidence. He spent time genuinely understanding our protocol layer before drawing a single frame, and it showed. The wallet and staking interfaces he designed were consistently praised in user interviews as the clearest in the space. He's also one of the most collaborative designers I've worked with: zero ego, total openness to feedback, and an ability to articulate design decisions that engineers and stakeholders actually found persuasive.",
    highlight: "Designed the clearest wallet UX in user testing",
  },
  {
    id: 4,
    name: "Ifeoma Eze",
    role: "Product Lead",
    company: "CredPal",
    relationship: "Direct collaborator · Led product design for CredPal's buy-now-pay-later feature",
    date: "January 2024",
    rating: 5,
    body: "Chimezie redesigned our BNPL checkout flow at a critical growth stage and the numbers speak for themselves. Conversion improved significantly and our NPS for the checkout experience jumped 18 points. But what I'd highlight beyond the metrics is how he works. He's thorough in discovery, honest when a brief needs challenging, and fast when we needed speed. He also mentored two junior designers on our team during his engagement, which wasn't part of the brief, but he just noticed they needed support and stepped in. That generosity is rare.",
    highlight: "+18 NPS points on checkout experience",
  },
  // Hidden until the details are confirmed with the reviewer
  // {
  //   id: 5,
  //   name: "Oluwaseun Adeyemi",
  //   role: "Engineering Lead",
  //   company: "Hydrogen",
  //   relationship: "Engineering counterpart · Collaborated on Hydrogen's consumer banking product",
  //   date: "May 2023",
  //   rating: 5,
  //   body: "As an engineer, my biggest frustration with designers is handoff quality. Chimezie is the exception. His Figma files are structured like code: organised, named properly, with component logic that maps cleanly to how we build. He asks the right questions during sprint planning, flags edge cases before they become bugs, and responds to engineering constraints without sacrificing the design intent. The handoff-to-production fidelity on the Hydrogen project was the best I've experienced in eight years. He also genuinely gets how products are built, which changes the quality of the conversation entirely.",
  //   highlight: "Best handoff-to-production fidelity in 8 years",
  // },
  {
    id: 6,
    name: "Chiamaka Obiora",
    role: "Head of Design",
    company: "Payfi (Techstars '23)",
    relationship: "Senior colleague · Mentored Chimezie during Payfi engagement",
    date: "October 2022",
    rating: 5,
    body: "I mentored Chimezie during his time at Payfi and watched him grow into one of the most thoughtful product designers I've encountered. He has an unusual quality: he's both analytically rigorous and aesthetically refined, which is genuinely rare. Most designers are strong in one direction. Chimezie sweats the data and the visual detail equally. He's also coachable in the best sense. He absorbs feedback quickly, implements it, and then builds on it further. I'd hire him without hesitation.",
    highlight: "Analytically rigorous and aesthetically refined",
  },
];

const stats = [
  { value: String(reviews.length), label: "Recommendations" },
  { value: "5.0", label: "Average Rating" },
  { value: "5+", label: "Years Experience" },
  { value: "100%", label: "Would Rehire" },
];

export default function ReviewsPage() {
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

      {/* Hero */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-16">
        <h1 className="hero-line hero-line-2 text-[clamp(40px,10vw,120px)] font-black leading-[0.9] tracking-[-0.03em] text-white mb-6">
          REVIEWS
        </h1>
        <p className="hero-line hero-line-3 text-lg md:text-xl italic text-justified text-white max-w-xl leading-relaxed">
          Collected from managers, product leads, and design leads across Casava, Bitpowr, CredPal, and Payfi.
        </p>
      </div>

      {/* Stats */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-16">
        <div className="hero-line hero-line-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-surface rounded-2xl p-6 text-center">
              <p className="text-4xl md:text-5xl font-black text-white mb-1">{stat.value}</p>
              <p className="text-sm text-white/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="text-lg text-white/50 mb-12">recommendations.</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review, i) => (
            <article
              key={review.id}
              className="reveal bg-surface rounded-2xl p-8 flex flex-col"
              style={{ transitionDelay: `${Math.min(i * 0.08, 0.4)}s` }}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, s) => (
                  <span key={s} className="text-white text-sm">&#9733;</span>
                ))}
              </div>

              {/* Highlight */}
              <p className="text-xs text-white/50 border border-white/15 rounded-full px-3 py-1 self-start mb-5">
                {review.highlight}
              </p>

              {/* Body */}
              <blockquote className="text-sm italic text-white/75 leading-relaxed flex-1 mb-8">
                &ldquo;{review.body}&rdquo;
              </blockquote>

              {/* Reviewer */}
              <div className="border-t border-white/15 pt-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-bold text-white text-sm">{review.name}</p>
                    <p className="text-xs text-white/60 mt-0.5">{review.role} · {review.company}</p>
                    <p className="text-xs text-white/50 mt-1">{review.relationship}</p>
                  </div>
                  <p className="text-xs text-white/50 flex-shrink-0">{review.date}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
