"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getAllCaseStudies } from "@/lib/case-studies";

export default function WorksPage() {
  const caseStudies = getAllCaseStudies();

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
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg)", color: "var(--ink)" }}>
      <Nav />

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-28 md:pt-36 pb-16">
        <div className="reveal mb-14">
          <p
            className="text-[12px] uppercase tracking-[0.15em] mb-4"
            style={{ color: "var(--muted)" }}
          >
            Selected work
          </p>
          <h1
            className="font-serif italic text-[clamp(36px,5vw,56px)] leading-[1.1] tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Projects I&apos;ve shaped
          </h1>
          <p className="text-[15px] max-w-lg leading-relaxed" style={{ color: "var(--muted)" }}>
            A collection of product design work spanning fintech, insurtech, proptech, and blockchain infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {caseStudies.map((cs, i) => {
            const tags = cs.category.split("·").map((t) => t.trim());
            return (
              <Link
                key={cs.slug}
                href={`/work/${cs.slug}`}
                className="reveal group block"
              >
                <div
                  className="rounded-xl overflow-hidden transition-all duration-400 hover:shadow-lg"
                  style={{ backgroundColor: "var(--surface)", borderBottom: "1px solid var(--border)" }}
                >
                  <div className="md:grid md:grid-cols-[1fr_1.2fr] gap-0">
                    <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-5">
                        <span
                          className="text-[12px] uppercase tracking-[0.12em] font-medium"
                          style={{ color: "var(--muted)" }}
                        >
                          {cs.company}
                        </span>
                        <span
                          className="text-[11px] px-2.5 py-0.5 rounded-full"
                          style={{
                            backgroundColor: "var(--accent)",
                            color: "var(--bg)",
                          }}
                        >
                          0{i + 1}
                        </span>
                      </div>
                      <h2
                        className="text-xl md:text-2xl font-semibold leading-tight mb-3 transition-colors duration-300"
                        style={{ color: "var(--ink)" }}
                      >
                        <span className="group-hover:text-[var(--accent)] transition-colors duration-300">
                          {cs.tagline}
                        </span>
                      </h2>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {tags.map((tag) => (
                          <span key={tag} className="tag-pill">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div
                        className="flex items-center gap-4 text-[12px]"
                        style={{ color: "var(--muted)" }}
                      >
                        <span>{cs.role}</span>
                        <span style={{ color: "var(--border)" }}>|</span>
                        <span>{cs.period}</span>
                      </div>
                      <div className="mt-6">
                        <span
                          className="inline-flex items-center gap-2 text-[13px] font-medium transition-all duration-300 group-hover:gap-3"
                          style={{ color: "var(--accent)" }}
                        >
                          View case study
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </div>
                    <div className="relative aspect-[16/10] md:aspect-auto overflow-hidden">
                      {cs.heroMockupImage ? (
                        <Image
                          src={cs.heroMockupImage}
                          alt={cs.company}
                          fill
                          className="grayscale group-hover:grayscale-0 object-cover transition duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 60vw"
                        />
                      ) : cs.heroImages && cs.heroImages.length > 0 ? (
                        <Image
                          src={cs.heroImages[0]}
                          alt={cs.company}
                          fill
                          className="grayscale group-hover:grayscale-0 object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, 60vw"
                        />
                      ) : (
                        <div className={`${cs.color} w-full h-full`} />
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <Footer />
    </div>
  );
}
