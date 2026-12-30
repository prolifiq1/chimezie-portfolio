"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectDemo from "@/components/demo/ProjectDemo";
import { demos } from "@/lib/demos";
import type { CaseStudy } from "@/lib/case-studies";
import EcosystemMap from "@/components/diagrams/EcosystemMap";
import JourneyMap from "@/components/diagrams/JourneyMap";
import ServiceBlueprint from "@/components/diagrams/ServiceBlueprint";

export default function HydrogenServiceDesignClient({ cs }: { cs: CaseStudy }) {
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
    <div className="bg-[var(--bg)] min-h-screen page-enter">
      <Nav />

      {/* Metadata labels */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-32 md:pt-40">
        <div className="reveal flex justify-end">
          <div className="grid grid-cols-2 md:flex md:flex-col gap-x-12 gap-y-2 md:gap-y-1.5 text-right">
            {[
              { label: "INDUSTRY:", value: cs.category.split("·")[0].trim() },
              { label: "CLIENT:", value: cs.company },
              { label: "YEAR:", value: cs.period.match(/\d{4}/)?.[0] || cs.period },
              { label: "EXPERIENCE:", value: cs.role },
            ].map((item) => (
              <div key={item.label} className="flex items-baseline gap-3 justify-end">
                <span className="text-[11px] text-white/50 tracking-wider uppercase">{item.label}</span>
                <span className="text-sm font-bold text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero: Image + Title */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="reveal grid md:grid-cols-[1fr_1fr] gap-8 md:gap-12 items-end">
          <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
            {cs.heroMockupImage ? (
              <Image
                src={cs.heroMockupImage}
                alt={`${cs.company} product mockup`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className={`${cs.color} w-full h-full flex items-center justify-center`}>
                <p
                  className="text-6xl md:text-8xl font-black tracking-tight leading-none select-none uppercase"
                  style={{ color: cs.accentHex, opacity: 0.08 }}
                >
                  {cs.company}
                </p>
              </div>
            )}
          </div>
          <div className="flex items-end">
            <h1 className="text-[clamp(32px,6vw,80px)] font-black leading-[0.9] tracking-[-0.03em] text-white">
              {cs.company}
            </h1>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-10">
        <h2 className="reveal text-lg text-white/50 mb-8">about.</h2>
        <p className="reveal text-lg md:text-xl italic text-justified text-white/75 leading-relaxed max-w-3xl">
          {cs.summary}
        </p>
      </div>

      <section aria-labelledby="demo-title" className="reveal max-w-[1400px] mx-auto px-6 md:px-10 pb-20">
        <h2 id="demo-title" className="text-2xl md:text-3xl font-black tracking-tight text-white leading-tight mb-2">{demos.hydrogen.headline}</h2>
        <p className="text-[15px] text-white/70 leading-relaxed mb-8 max-w-[60ch]">{demos.hydrogen.intro}</p>
        <ProjectDemo slug="hydrogen" />
      </section>

      {/* Honesty Callout */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-20">
        <div className="reveal bg-surface rounded-2xl p-6">
          <p className="text-xs text-white/50 mb-3">a note on this case study.</p>
          <p className="text-sm text-white leading-relaxed">
            I led the design of this service in 2023. The maps below are my own, drawn more recently, to set out the service as it worked and the decisions I made within it.
          </p>
        </div>
      </div>

      {/* Service Context */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="reveal text-lg text-white/50 mb-10">service context.</h2>

        <div className="md:grid md:grid-cols-[1fr_2fr] gap-16 mb-14">
          <h3 className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight mb-8 md:mb-0">
            {cs.challenge.headline}
          </h3>
          <div className="reveal space-y-4 text-white/70 italic text-justified leading-relaxed">
            {cs.challenge.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="reveal bg-surface rounded-2xl p-8">
          <p className="text-sm text-white/50 mb-6">service landscape.</p>
          <ul className="grid md:grid-cols-2 gap-4">
            {[
              "Hydrogen is backed by Access Corporation, one of Nigeria's largest banking groups, expanding fintech services across West and East Africa",
              "Three markets (Nigeria, Ghana, Kenya) each with distinct currencies, languages, and regulatory requirements",
              "Two major product surfaces: Terminal Management System (TMS) for ops teams and HydrogenPay POS for merchants",
              "No shared design system existed. Products were built in isolation, with engineering making UI decisions ad hoc",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white">
                <span className="mt-0.5 text-white/50 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Research */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="reveal text-lg text-white/50 mb-10">research.</h2>

        <div className="md:grid md:grid-cols-[1fr_2fr] gap-16 mb-14">
          <h3 className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight mb-8 md:mb-0">
            {cs.research.headline}
          </h3>
          <div className="reveal space-y-4 text-white/70 italic text-justified leading-relaxed">
            {cs.research.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="reveal bg-surface rounded-2xl p-8 mb-6">
          <p className="text-sm text-white/50 mb-6">key insights.</p>
          <ul className="grid md:grid-cols-2 gap-4">
            {cs.research.insights.map((insight, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white">
                <span className="mt-0.5 text-white/50 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                {insight}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal bg-surface rounded-2xl p-8">
          <p className="text-sm text-white/50 mb-6">research methods.</p>
          <ul className="grid md:grid-cols-2 gap-4">
            {[
              "Competitive audit of POS and terminal management products across Nigeria, Ghana, and Kenya",
              "Stakeholder interviews with compliance and regional teams to map regulatory constraints",
              "Mapping of UX patterns that were legally constrained vs. stylistically flexible by market",
              "Internal design audit of existing product surfaces to quantify inconsistency",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white">
                <span className="mt-0.5 text-white/50 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Service Maps */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="reveal text-lg text-white/50 mb-10">service design.</h2>

        <div className="md:grid md:grid-cols-[1fr_2fr] gap-16 mb-16">
          <h3 className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight mb-8 md:mb-0">
            Three views of the same service
          </h3>
          <div className="reveal space-y-4 text-white/70 italic text-justified leading-relaxed">
            <p>
              To make the service legible to different audiences — engineering, product leadership, and compliance — I drew it three ways. The ecosystem map shows who is involved and what flows between them. The journey map follows a merchant through the service end-to-end. The blueprint exposes what happens behind the line of visibility.
            </p>
          </div>
        </div>

        <div className="reveal mb-16">
          <EcosystemMap />
        </div>
        <div className="reveal mb-16">
          <JourneyMap />
        </div>
        <div className="reveal">
          <ServiceBlueprint />
        </div>
      </div>

      {/* Key Design Decisions */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
        <h2 className="reveal text-lg text-white/50 mb-10">decisions.</h2>

        <div className="md:grid md:grid-cols-[1fr_2fr] gap-16 mb-16">
          <h3 className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight mb-8 md:mb-0">
            {cs.process.headline}
          </h3>
          <div className="reveal space-y-4 text-white/70 italic text-justified leading-relaxed">
            {cs.process.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {[
            {
              decision: "Build the design system before shipping either product",
              tradeoff: "Slower initial velocity. The first weeks produced no visible product work. Leadership pressure to ship was real.",
              rationale: "Without a shared foundation, two products shipping simultaneously would fracture into UI inconsistency that would take months to unwind.",
            },
            {
              decision: "Design for multi-market compliance at the component level",
              tradeoff: "More complexity per component. Currency dropdowns, language toggles, and locale-aware validation added overhead.",
              rationale: "The alternative was product-level rebuilds for each new market. By absorbing complexity into reusable components, Ghana and Kenya could launch without redesigning.",
            },
            {
              decision: "Optimise POS flows for outdoor merchant environments",
              tradeoff: "Information density was lower than a typical dashboard. Some stakeholders initially wanted more data on-screen.",
              rationale: "POS devices operate in variable lighting, often outdoors, with time pressure. Fewer, clearer steps — merchant feedback validated this.",
            },
            {
              decision: "Present directly to CEO, CPO, and Product Director",
              tradeoff: "Early concepts received pushback — real disagreements about direction.",
              rationale: "I incorporated feedback, redesigned, and re-presented. The conversation shifted when leadership could see the thinking had evolved.",
            },
          ].map((item, i) => (
            <div key={i} className="reveal bg-surface rounded-2xl p-8" style={{ transitionDelay: `${(i + 1) * 0.1}s` }}>
              <p className="text-xs text-white/50 mb-2">decision {String(i + 1).padStart(2, "0")}.</p>
              <h4 className="font-bold text-white text-lg mb-6">{item.decision}</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs text-white/50 mb-2">trade-off.</p>
                  <p className="text-sm text-white/70 italic leading-relaxed">{item.tradeoff}</p>
                </div>
                <div>
                  <p className="text-xs text-white/50 mb-2">rationale.</p>
                  <p className="text-sm text-white/70 italic leading-relaxed">{item.rationale}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Outcomes */}
      <div className="py-20 md:py-28 bg-surface">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <p className="text-sm text-white/50 mb-10">outcomes.</p>

          <div className="md:grid md:grid-cols-[1fr_2fr] gap-16 mb-14">
            <h3 className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight mb-8 md:mb-0">
              {cs.outcomes.headline}
            </h3>
            <div className="reveal space-y-4 text-white/70 italic leading-relaxed">
              <p>{cs.outcomes.body}</p>
            </div>
          </div>

          {cs.outcomes.metrics && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
              {cs.outcomes.metrics.map((m, i) => (
                <div key={i} className="reveal rounded-2xl border border-white/10 p-6 hover:border-white/30 transition-colors"
                  style={{ transitionDelay: `${(i + 1) * 0.1}s` }}>
                  <p className="text-4xl md:text-5xl font-black text-white mb-2">{m.value}</p>
                  <p className="text-sm font-medium text-white/70 mb-1">{m.label}</p>
                  <p className="text-xs text-white/50">{m.context}</p>
                </div>
              ))}
            </div>
          )}

          <div className="reveal rounded-2xl border border-white/10 p-8">
            <p className="text-sm text-white/50 mb-6">what I would do differently.</p>
            <ul className="space-y-4">
              {[
                "Run moderated usability testing with merchants in-market earlier, rather than relying on competitive audit and stakeholder interviews alone",
                "Document the design system's decision rationale more rigorously — the system survived my departure, but the reasoning didn't transfer as cleanly",
                "Push for a service blueprint exercise with engineering and ops earlier in the engagement",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                  <span className="mt-0.5 text-white/50 flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Reflection */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <h2 className="reveal text-lg text-white/50 mb-10">reflection.</h2>

        <div className="md:grid md:grid-cols-[1fr_2fr] gap-16">
          <h3 className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight mb-8 md:mb-0">
            {cs.reflection.headline}
          </h3>
          <div className="reveal space-y-4 text-white/70 italic text-justified leading-relaxed">
            {cs.reflection.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Product Screens */}
      {cs.solution.screens && cs.solution.screens.length > 0 && (
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28 border-t border-white/15">
          <h2 className="reveal text-lg text-white/50 mb-10">screens.</h2>

          <div className="reveal md:grid md:grid-cols-[1fr_2fr] gap-16 mb-14">
            <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight mb-8 md:mb-0">
              {cs.solution.headline}
            </h3>
            <div className="space-y-4 text-white/70 italic text-justified leading-relaxed">
              {cs.solution.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {cs.solution.screens.filter((s) => s.image).map((screen, i) => (
              <div key={i} className="reveal" style={{ transitionDelay: `${Math.min((i + 1) * 0.1, 0.4)}s` }}>
                <div className="relative w-full h-56 md:h-80 bg-white rounded-2xl overflow-hidden">
                  <Image
                    src={screen.image!}
                    alt={screen.label}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="mt-3 mb-8">
                  <p className="text-sm font-bold text-white">{screen.label}</p>
                  <p className="text-sm text-white/60 leading-relaxed">{screen.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next Project */}
      {cs.nextSlug && (
        <div className="border-t border-white/15">
          <Link
            href={`/work/${cs.nextSlug}`}
            className="block max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-20 group"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-white/50 mb-4">next project.</p>
                <p className="text-3xl md:text-5xl font-black tracking-tight text-white group-hover:opacity-50 transition-opacity capitalize">
                  {cs.nextSlug} &rarr;
                </p>
              </div>
              <div className="w-12 h-12 rounded-full border border-white/25 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all text-white/50">
                &rarr;
              </div>
            </div>
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}
