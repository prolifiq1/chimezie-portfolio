"use client";

import { useState } from "react";

const testimonials = [
  {
    quote:
      "Joseph brought clarity to our chaotic product process. His design thinking transformed how our team approaches problem-solving.",
    name: "Adewale O.",
    role: "CTO, Casava Insurtech",
  },
  {
    quote:
      "One of the most thoughtful designers I've worked with. He doesn't just make things look good — he makes them work.",
    name: "Michael A.",
    role: "PM, Hydrogen Pay",
  },
  {
    quote:
      "Joseph's ability to translate complex requirements into intuitive interfaces is exceptional. A true product thinker.",
    name: "Sandra E.",
    role: "Head of Product, BitPowr",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="px-6 md:px-10 py-24">
      <h2 className="reveal text-sm text-[var(--muted)] tracking-widest uppercase mb-12">
        Kind words
      </h2>

      <div className="reveal max-w-3xl">
        <blockquote className="font-serif text-2xl md:text-3xl italic leading-relaxed mb-8">
          &ldquo;{testimonials[current].quote}&rdquo;
        </blockquote>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">{testimonials[current].name}</p>
            <p className="text-sm text-[var(--muted)]">
              {testimonials[current].role}
            </p>
          </div>

          <div className="flex gap-3">
            <button onClick={prev} className="testimonial-arrow" aria-label="Previous">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button onClick={next} className="testimonial-arrow" aria-label="Next">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
