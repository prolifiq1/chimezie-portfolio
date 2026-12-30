"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectDemo from "@/components/demo/ProjectDemo";
import { demos } from "@/lib/demos";
import { getCaseStudy } from "@/lib/case-studies";
import type { CaseStudy } from "@/lib/case-studies";
import SymptomSensePrototype from "@/components/SymptomSensePrototype";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "The challenge" },
  { id: "research", label: "Research & insights" },
  { id: "process", label: "Design process" },
  { id: "solution", label: "The solution" },
  { id: "outcomes", label: "The impact" },
  { id: "reflection", label: "Final thoughts" },
];

function PhoneMockup({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative mx-auto w-full">
      <div className="mx-auto rounded-[2.6rem] shadow-lg" style={{ background: "linear-gradient(160deg, #2c2c2e 0%, #1a1a1a 100%)", padding: "7px" }}>
        <div className="relative rounded-[2.1rem] overflow-hidden bg-black" style={{ aspectRatio: "9/19.5" }}>
          <Image src={src} alt={alt} fill className="object-cover object-top" sizes="(max-width: 768px) 45vw, 280px" priority={priority} />
        </div>
      </div>
    </div>
  );
}

function SidebarTOC({ activeId }: { activeId: string }) {
  return (
    <aside className="hidden lg:block sticky top-28 self-start w-[180px] shrink-0">
      <p className="text-[11px] text-[var(--muted)] font-medium tracking-wide uppercase mb-4">On this page</p>
      <nav className="flex flex-col gap-1">
        {tocSections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`text-[13px] py-1.5 transition-colors ${
              activeId === s.id ? "text-white font-medium" : "text-[var(--ink)]/40 hover:text-[var(--ink)]/70"
            }`}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default function CaseStudyClient({ cs }: { cs: CaseStudy }) {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    // Reveals sections as they enter the screen. Kept apart from the contents
    // tracker below, whose narrow band the last section can never scroll into.
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const tocObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60% 0px" }
    );
    tocSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) tocObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
      tocObserver.disconnect();
    };
  }, []);

  const industryTags = cs.category.split("·").map((t) => t.trim());

  return (
    <div className="bg-[var(--bg)] min-h-screen page-enter">
      <Nav />

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-24 md:pt-28">
        {/* Breadcrumb */}
        <nav className="reveal flex items-center gap-2 text-[13px] text-[var(--muted)] mb-8">
          <Link href="/" className="hover:text-[var(--ink)] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/work" className="hover:text-[var(--ink)] transition-colors">Work</Link>
          <span>/</span>
          <span className="text-[var(--ink)]/60">{cs.company}</span>
        </nav>

        {/* Header */}
        <div className="reveal mb-8">
          {cs.logo && (
            <Image src={cs.logo} alt={cs.company} width={40} height={40} className="grayscale mb-4 rounded-lg" />
          )}
          <h1 className="text-[clamp(32px,5vw,52px)] font-bold tracking-[-0.02em] text-[var(--ink)] leading-[1.1] mb-4">
            {cs.tagline}
          </h1>
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {industryTags.map((tag) => (
              <span key={tag} className="text-[12px] text-[var(--ink)]/50 px-3 py-1 bg-[var(--surface)] rounded-full">
                {tag}
              </span>
            ))}
            {cs.liveUrl && (
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] text-white px-3 py-1 bg-white/10 rounded-full hover:bg-white/15 transition-colors"
              >
                Visit live site
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 8L8 2M8 2H3.5M8 2v4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Meta info row */}
        <div className="reveal grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6 py-6 border-t border-b border-[var(--border)] mb-10">
          {[
            { label: "Industry", value: industryTags[0] },
            { label: "Role", value: cs.role },
            { label: "Project type", value: cs.category },
            { label: "Year", value: cs.period.match(/\d{4}/)?.[0] || cs.period },
            { label: "Location", value: cs.location.split("·")[0].trim() },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-[11px] text-[var(--muted)] uppercase tracking-wide mb-1">{item.label}</p>
              <p className="text-[13px] font-medium text-[var(--ink)]">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Hero image */}
        <div className="reveal mb-16">
          {cs.heroMockupImage ? (
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden">
              <Image src={cs.heroMockupImage} alt={`${cs.company} product`} fill className="object-cover" sizes="100vw" priority />
            </div>
          ) : cs.heroImages && cs.heroImages.length > 0 ? (
            <div className="flex justify-center gap-4">
              {cs.heroImages.slice(0, 3).map((img, i) => (
                <div key={i} className="w-[180px]">
                  <PhoneMockup src={img} alt={`${cs.company} screen ${i + 1}`} priority={i === 0} />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Impact metrics */}
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {cs.outcomes.metrics.map((metric, i) => (
            <div key={i} className="bg-[var(--surface)] rounded-xl p-5 text-center">
              <p className="text-2xl md:text-3xl font-bold text-[var(--ink)] mb-1">{metric.value}</p>
              <p className="text-[13px] font-medium text-[var(--ink)]/60 mb-0.5">{metric.label}</p>
              <p className="text-[11px] text-[var(--muted)]">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>

      {demos[cs.slug] && (
        <section aria-labelledby="demo-title" className="reveal max-w-[1200px] mx-auto px-5 md:px-8 mb-20">
          <h2 id="demo-title" className="text-2xl md:text-3xl font-bold text-[var(--ink)] leading-tight mb-2">{demos[cs.slug].headline}</h2>
          <p className="text-[15px] text-[var(--ink)]/60 leading-relaxed mb-8 max-w-[60ch]">{demos[cs.slug].intro}</p>
          <ProjectDemo slug={cs.slug} />
        </section>
      )}

      {/* Main content with sidebar TOC */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 flex gap-12">
        <SidebarTOC activeId={activeSection} />

        <div className="flex-1 min-w-0">
          {/* Overview */}
          <section id="overview" className="reveal py-12 border-t border-[var(--border)]">
            <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
              <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">Overview</p>
              <div className="space-y-4 text-[15px] text-[var(--ink)]/60 leading-relaxed">
                <p>{cs.summary}</p>
              </div>
            </div>
          </section>

          {/* Challenge */}
          <section id="challenge" className="reveal py-12 border-t border-[var(--border)]">
            <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
              <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">The challenge</p>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-5 leading-tight">{cs.challenge.headline}</h3>
                <div className="space-y-4 text-[15px] text-[var(--ink)]/60 leading-relaxed">
                  {cs.challenge.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {cs.challenge.image && (
                  <div className="mt-8">
                    {cs.mobileApp ? (
                      <div className="flex justify-center">
                        <div className="w-[200px]"><PhoneMockup src={cs.challenge.image} alt="Challenge context" /></div>
                      </div>
                    ) : (
                      <div className="relative w-full h-64 md:h-[380px] rounded-xl overflow-hidden">
                        <Image src={cs.challenge.image} alt="Challenge context" fill className="object-cover object-top" sizes="100vw" />
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Research */}
          <section id="research" className="reveal py-12 border-t border-[var(--border)]">
            <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
              <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">Research</p>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-5 leading-tight">{cs.research.headline}</h3>
                <div className="space-y-4 text-[15px] text-[var(--ink)]/60 leading-relaxed mb-8">
                  {cs.research.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="bg-[var(--surface)] rounded-xl p-6">
                  <p className="text-[12px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4">Key insights</p>
                  <ul className="grid md:grid-cols-2 gap-3">
                    {cs.research.insights.map((insight, i) => (
                      <li key={i} className="flex items-start gap-3 text-[14px] text-[var(--ink)]/70">
                        <span className="text-[12px] text-[var(--ink)]/20 font-mono mt-0.5 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                        {insight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Process */}
          <section id="process" className="reveal py-12 border-t border-[var(--border)]">
            <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
              <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">Process</p>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-5 leading-tight">{cs.process.headline}</h3>
                <div className="space-y-4 text-[15px] text-[var(--ink)]/60 leading-relaxed mb-8">
                  {cs.process.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="space-y-0">
                  {cs.process.steps.map((step, i) => (
                    <div key={i} className="flex gap-4 py-4 border-t border-[var(--border)]">
                      <span className="text-[12px] text-[var(--ink)]/20 font-mono pt-0.5 w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <h4 className="text-[15px] font-semibold text-[var(--ink)] mb-1">{step.title}</h4>
                        <p className="text-[13px] text-[var(--ink)]/50 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Solution */}
          <section id="solution" className="reveal py-12 border-t border-[var(--border)]">
            <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
              <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">Solution</p>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-5 leading-tight">{cs.solution.headline}</h3>
                <div className="space-y-4 text-[15px] text-[var(--ink)]/60 leading-relaxed mb-8">
                  {cs.solution.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {/* Screens */}
                {cs.mobileApp ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10">
                    {cs.solution.screens.map((screen, i) => (
                      <div key={i} className="reveal">
                        {screen.image && <PhoneMockup src={screen.image} alt={screen.label} priority={i < 2} />}
                        <div className="mt-3 text-center">
                          <p className="text-[13px] font-medium text-[var(--ink)] mb-0.5">{screen.label}</p>
                          <p className="text-[11px] text-[var(--ink)]/40">{screen.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-5 mb-10">
                    {cs.solution.screens.map((screen, i) => (
                      <div key={i} className="reveal">
                        {screen.image ? (
                          <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden">
                            <Image src={screen.image} alt={screen.label} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 50vw" />
                          </div>
                        ) : (
                          <div className={`${cs.color} h-48 md:h-64 rounded-xl flex items-center justify-center`}>
                            <p className="text-sm text-[var(--ink)]/20">Screenshot</p>
                          </div>
                        )}
                        <div className="mt-2">
                          <span className="text-[13px] font-medium text-[var(--ink)]">{screen.label}</span>
                          <span className="text-[13px] text-[var(--ink)]/40"> &middot; {screen.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Flows */}
                {cs.solution.flows?.map((flow, fi) => (
                  <div key={fi} className="mb-10 last:mb-0">
                    <div className="mb-6">
                      <p className="text-[11px] text-[var(--ink)]/25 uppercase tracking-wide mb-1">Flow {String(fi + 1).padStart(2, "0")}</p>
                      <h4 className="text-lg font-semibold text-[var(--ink)] mb-1">{flow.title}</h4>
                      <p className="text-[13px] text-[var(--ink)]/40">{flow.description}</p>
                    </div>
                    {cs.mobileApp ? (
                      <div className={`grid gap-4 grid-cols-2 ${flow.steps.length <= 3 ? "md:grid-cols-3" : flow.steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-5"}`}>
                        {flow.steps.map((step, si) => (
                          <div key={si} className="reveal">
                            <PhoneMockup src={step.image} alt={step.caption} />
                            <div className="mt-2">
                              <span className="text-[11px] text-[var(--ink)]/20">{step.step}</span>
                              <p className="text-[11px] text-[var(--ink)]/40 mt-0.5">{step.caption}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className={`grid gap-3 ${flow.steps.length <= 3 ? "md:grid-cols-3" : "md:grid-cols-5"}`}>
                        {flow.steps.map((step, si) => (
                          <div key={si} className="reveal">
                            <div className="relative w-full h-40 md:h-48 rounded-xl overflow-hidden">
                              <Image src={step.image} alt={step.caption} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 20vw" />
                            </div>
                            <div className="mt-2">
                              <span className="text-[11px] text-[var(--ink)]/20">{step.step}</span>
                              <p className="text-[11px] text-[var(--ink)]/40 mt-0.5">{step.caption}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SymptomSense Prototype */}
          {cs.slug === "symptomsense" && (
            <section className="reveal py-12 border-t border-[var(--border)]">
              <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
                <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">Prototype</p>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-3">Try it yourself.</h3>
                  <p className="text-[15px] text-[var(--ink)]/50 mb-8">Describe your symptoms, select context, and get a live AI triage verdict.</p>
                  <div className="max-w-2xl"><SymptomSensePrototype /></div>
                  <p className="mt-4 text-[11px] text-[var(--muted)]">For informational purposes only. This is not a medical diagnosis.</p>
                </div>
              </div>
            </section>
          )}

          {/* Outcomes */}
          <section id="outcomes" className="reveal py-12 border-t border-[var(--border)]">
            <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
              <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">Impact</p>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-5 leading-tight">{cs.outcomes.headline}</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {cs.outcomes.metrics.map((metric, i) => (
                    <div key={i} className="bg-[var(--surface)] rounded-xl p-4">
                      <p className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-0.5">{metric.value}</p>
                      <p className="text-[13px] text-[var(--ink)]/50">{metric.label}</p>
                    </div>
                  ))}
                </div>
                <p className="text-[15px] text-[var(--ink)]/60 leading-relaxed">{cs.outcomes.body}</p>
                {cs.liveUrl && (
                  <a
                    href={cs.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-white text-black text-[13px] font-medium rounded-full hover:bg-white/85 transition-colors"
                  >
                    View live project
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 10L10 2M10 2H4M10 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </section>

          {/* Reflection */}
          <section id="reflection" className="reveal py-12 border-t border-[var(--border)]">
            <div className="md:grid md:grid-cols-[140px_1fr] gap-10">
              <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide mb-4 md:mb-0 md:pt-1">Reflection</p>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-[var(--ink)] mb-5 leading-tight">{cs.reflection.headline}</h3>
                <div className="space-y-4 text-[15px] text-[var(--ink)]/60 leading-relaxed">
                  {cs.reflection.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* More to explore */}
          {(cs.nextSlug || cs.prevSlug) && (
            <section className="reveal py-12 border-t border-[var(--border)]">
              <div className="flex items-center justify-between mb-8">
                <p className="text-[13px] text-[var(--muted)] font-medium uppercase tracking-wide">More work</p>
                <Link href="/work" className="text-[13px] text-white hover:underline">See all projects</Link>
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                {[cs.nextSlug, cs.prevSlug].filter(Boolean).map((slug) => {
                  const other = getCaseStudy(slug!);
                  if (!other) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/work/${slug}`}
                      className="group relative block overflow-hidden rounded-xl aspect-[16/10]"
                    >
                      <Image src={other.thumbnail} alt={other.company} fill className="grayscale group-hover:grayscale-0 object-cover transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <p className="text-white text-lg font-bold">{other.company}</p>
                        <p className="text-white/60 text-[12px]">{other.category}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
}
