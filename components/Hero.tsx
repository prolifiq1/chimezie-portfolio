"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 md:px-10 overflow-hidden">
      {/* Subtitle */}
      <p className="hero-animate hero-animate-1 text-sm text-[var(--muted)] tracking-widest uppercase mb-6">
        Product Designer | Freelance Consultant
      </p>

      {/* Main heading */}
      <h1 className="hero-animate hero-animate-2 font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.1] max-w-4xl mb-8">
        Creative direction for{" "}
        <em className="italic">bold founders.</em>
      </h1>

      {/* Giant background name */}
      <div className="hero-animate hero-animate-3 absolute bottom-8 left-0 right-0 flex justify-center pointer-events-none select-none">
        <span className="text-[20vw] md:text-[16vw] font-bold leading-none text-[var(--accent)] opacity-90 tracking-tight lowercase text-shimmer">
          chimezie
        </span>
      </div>

      {/* CTA */}
      <div className="hero-animate hero-animate-4 relative z-10">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-[var(--accent)] font-medium text-sm hover:gap-3 transition-all line-draw"
        >
          See my work
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
