"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const IMAGES = {
  hosseini: "/me/khaled-hosseini.jpg",
  currentBook:
    "https://covers.openlibrary.org/b/isbn/9780525562023-L.jpg",
  bruno: "/me/bruno-fernandes.jpg",
  mufcCrest: "/me/manchester-united-crest.png",
};

const writings = [
  {
    title: "Say You Love Me",
    publication: "Kalahari Review",
    year: "2020",
    type: "Short Story",
    description:
      "A short story published on the Kalahari Review, one of Africa's most respected literary journals for contemporary African writing.",
    url: "https://kalaharireview.com/say-you-love-me-6b350f3e291e",
  },
  {
    title: "Stronger than Pain",
    publication: "African Writer",
    year: "2017",
    type: "Short Story",
    description:
      "A fiction piece rooted in Nigerian village life, exploring themes of resilience, community, and the weight of tradition.",
    url: "https://www.africanwriter.com/stronger-pain-fiction-onuchukwu-joseph-chimezie/",
  },
  {
    title: "Mama and her Boy",
    publication: "African Writer",
    year: "2019",
    type: "Flash Fiction",
    description:
      "A flash fiction piece exploring the intense bond between a mother and her son, and the quiet weight of family, love, and personal struggle.",
    url: "https://www.africanwriter.com/mama-and-her-boy-flash-fiction-by-onuchukwu-joseph-chimezie/",
  },
  {
    title: "Grieving",
    publication: "African Writer",
    year: "2019",
    type: "Short Story",
    description:
      "A short fiction piece exploring themes of grief and loss, published on African Writer.",
    url: "https://www.africanwriter.com/onuchukwu-joseph-chimezie-grieving/",
  },
  {
    title: "Forever, Forever",
    publication: "African Writer",
    year: "2018",
    type: "Flash Fiction",
    description:
      "A flash fiction piece meditating on heartbreak and romantic loss, exploring the permanence of longing.",
    url: "https://www.africanwriter.com/forever-forever-flash-fiction-onuchukwu-joseph-chimezie/",
  },
  {
    title: "#33PenDownForFriendship – A Time To Tell",
    publication: "ELSiEiSY Blog",
    year: "2018",
    type: "Short Story",
    description:
      "A dark fictional confessional narrative about betrayal and false accusation.",
    url: "https://www.elsieisy.com/33pendownforfriendship-time-tell/",
  },
  {
    title: "Darkness & Despair",
    publication: "Nantygreens",
    year: "2020",
    type: "Short Story",
    description:
      "A fiction piece published on Nantygreens, exploring themes of loss and the human condition.",
    url: "https://nantygreens.com/fiction/darkness-despair-onuchukwu-joseph-chimezie/",
  },
  {
    title: "Love's Long Embrace",
    publication: "Nantygreens",
    year: "2020",
    type: "Short Story",
    description:
      "A fiction piece exploring love, memory, and the passage of time.",
    url: "https://nantygreens.com/features/loves-long-embrace-onuchukwu-joseph-chimezie/",
  },
  {
    title: "How to Tell a Nigerian Love Story",
    publication: "ELSiEiSY Blog",
    year: "2020",
    type: "Short Story",
    description:
      "A satirical short story. A sharp, funny, and tender take on love told through an unmistakably Nigerian lens.",
    url: "https://www.elsieisy.com/loveliteraticontest-how-to-tell-a-nigerian-love-story-by-joseph-chimezie/",
  },
  {
    title: "Essays on Design & Life",
    publication: "Substack",
    year: "Ongoing",
    type: "Essays",
    description:
      "Writing on design, product thinking, and whatever's occupying the mind. Subscribe to follow along.",
    url: "https://substack.com/@josephchimezie1",
  },
];

const values = [
  {
    title: "Outcomes over aesthetics",
    body: "A beautiful screen that confuses users is a design failure. I measure success in churn rates, adoption curves, and task completion.",
  },
  {
    title: "Clarity is the craft",
    body: "The hardest design problems are informational: what to say, in what order, with what emphasis.",
  },
  {
    title: "Constraints are tools",
    body: "Regulatory requirements, engineering limits, tight timelines. Every constraint is a design parameter.",
  },
  {
    title: "Research before pixels",
    body: "I don't open Figma until I understand the problem. Discovery, user interviews, competitive benchmarking.",
  },
];

const now = [
  { label: "Studied", value: "MSc AI & Data Science (Distinction)", sub: "University of Hull" },
  { label: "Reading", value: "On Earth We're Briefly Gorgeous", sub: "Ocean Vuong" },
  { label: "Listening", value: "Afrobeats. BNXN on heavy rotation.", sub: null },
  { label: "Following", value: "Manchester United. Every game.", sub: null },
  { label: "Available for", value: "Senior UI/UX & Lead Product Designer roles", sub: "Remote & hybrid" },
];

export default function MePage() {
  const [activeTab, setActiveTab] = useState<"All" | "Short Stories" | "Essays">("All");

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

      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-6 md:px-10 max-w-[1400px] mx-auto">
        <h1 className="hero-line hero-line-2 text-[clamp(48px,10vw,120px)] font-black leading-[0.9] tracking-[-0.03em] text-[var(--ink)] mb-12">
          JOSEPH
          <br />
          CHIMEZIE
        </h1>

        <div className="flex items-start justify-between gap-8 mb-10">
          <h2 className="text-lg text-[var(--muted)]">about.</h2>
          <a
            href="/resume"
            className="text-sm text-[var(--ink)] border border-[var(--border)] rounded-full px-5 py-2.5 hover:bg-white hover:text-black transition-colors flex-shrink-0"
          >
            View Resume
          </a>
        </div>

        <p className="text-[clamp(20px,3.5vw,36px)] font-black text-[var(--ink)] leading-snug tracking-tight max-w-4xl mb-10">
          I collaborate with startups and growth-stage companies worldwide,
          designing products that convert — across fintech, insurtech, and SaaS.
        </p>
      </section>

      {/* About Image + Secondary */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-16">
        <div className="grid md:grid-cols-[3fr_2fr] gap-5">
          <div className="relative overflow-hidden rounded-2xl min-h-[300px] md:min-h-[400px]">
            <Image
              src="/me/portrait.jpg"
              alt="Joseph Chimezie"
              fill
              className="grayscale object-cover object-top"
              sizes="(max-width: 768px) 100vw, 60vw"
              priority
            />
          </div>
          <div className="flex flex-col justify-end">
            <p className="text-sm md:text-base italic text-justified text-[var(--ink)]/60 leading-relaxed">
              I&apos;m dedicated to crafting functional, conversion-focused
              products that seamlessly align with my clients&apos; unique needs
              and long-term goals. 5+ years across fintech, insurtech, and
              SaaS — based in the United Kingdom, working remote.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-[var(--border)]">
        <h2 className="reveal text-lg text-[var(--muted)] mb-10">services.</h2>
        <div className="reveal space-y-1 text-center">
          {[
            "PRODUCT DESIGN",
            "UX RESEARCH",
            "DESIGN SYSTEMS",
            "UI & UX DESIGN",
            "PROTOTYPING",
          ].map((service) => (
            <p
              key={service}
              className="text-[clamp(28px,6vw,72px)] font-black italic tracking-tight text-[var(--ink)]"
            >
              {service}
            </p>
          ))}
        </div>
      </section>


      {/* Story */}
      <section className="py-24 md:py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-[1fr_2fr] gap-16">
          <div>
            <h2 className="reveal text-lg text-[var(--muted)] mb-4">story.</h2>
            <p className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight">
              More than a job title.
            </p>
          </div>
          <div className="reveal space-y-5 text-[var(--ink)]/60 text-base md:text-lg italic text-justified leading-relaxed">
            <p>
              I grew up in Lagos. Chaotic, fast, deeply human. Watching how
              people navigate commerce, negotiate under pressure, and make
              decisions with incomplete information gave me an early education
              in the kind of UX no textbook teaches. We moved to Onitsha,
              where I finished secondary school before studying{" "}
              <span className="text-[var(--ink)] not-italic font-medium">Engineering at the University of Benin</span>.
            </p>
            <p>
              Engineering taught me to think in systems. Design gave me a
              way to apply that thinking to people. I fell into product design
              through curiosity and stayed because of results. Over 5+ years
              across fintech, insurtech, logistics, and SaaS, that combination
              of analytical rigour and human-centred thinking has driven every
              meaningful outcome I&apos;ve shipped.
            </p>
            <p>
              I&apos;m currently based in Hull, having completed an{" "}
              <span className="text-[var(--ink)] not-italic font-medium">MSc in AI and Data Science (Distinction) at the University of Hull</span>,
              because the next frontier of UX is data-informed, not just
              user-informed. And yes, supporting United from Hull
              is exactly as character-building as it sounds.
            </p>
          </div>
        </div>
      </section>

      {/* Interests */}
      <section className="py-24 md:py-32 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-[var(--border)]">
        <h2 className="reveal text-lg text-[var(--muted)] mb-4">interests.</h2>
        <p className="reveal text-2xl md:text-3xl font-black tracking-tight mb-16">
          Life outside the Figma file.
        </p>

        {/* Books Featured */}
        <div className="reveal mb-3 rounded-2xl overflow-hidden">
          <div className="grid md:grid-cols-[2fr_3fr]">
            <div className="relative bg-black min-h-80 md:min-h-full overflow-hidden">
              <Image src={IMAGES.hosseini} alt="Khaled Hosseini" fill className="object-cover grayscale opacity-80" sizes="(max-width: 768px) 100vw, 40vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-xs text-white/50 mb-1">Favourite Author</p>
                <p className="text-xl font-bold text-white">Khaled Hosseini</p>
                <p className="text-xs text-white/50 mt-1">The Kite Runner · A Thousand Splendid Suns</p>
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-between bg-surface">
              <div>
                <p className="text-sm text-[var(--muted)] mb-6">books.</p>
                <p className="text-[var(--ink)]/60 italic text-justified leading-relaxed mb-8">
                  I read the way some designers sketch: constantly, and across
                  disciplines. Behavioural economics, design history, cognitive
                  science, fiction that breaks structural rules. Hosseini writes
                  about human suffering and resilience with a precision that
                  reminds me why empathy is a skill, not just a value.
                </p>
              </div>
              <div className="border-t border-[var(--border)] pt-6">
                <p className="text-xs text-[var(--muted)] mb-4">Currently Reading</p>
                <div className="flex items-center gap-5">
                  <div className="relative w-16 h-24 flex-shrink-0 rounded-lg overflow-hidden shadow-lg">
                    <Image src={IMAGES.currentBook} alt="On Earth We're Briefly Gorgeous" fill className="grayscale object-cover" sizes="64px" />
                  </div>
                  <div>
                    <p className="font-bold text-[var(--ink)] leading-snug mb-1">On Earth We&apos;re Briefly Gorgeous</p>
                    <p className="text-sm text-[var(--ink)]/40">Ocean Vuong</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Football Featured */}
        <div className="reveal mb-3 rounded-2xl overflow-hidden">
          <div className="relative grid md:grid-cols-[3fr_2fr] md:min-h-[540px]" style={{ background: "#0a0a0a" }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
              <Image src={IMAGES.mufcCrest} alt="" width={400} height={400} className="grayscale object-contain" />
            </div>
            <div className="relative z-10 p-8 md:p-12 flex flex-col justify-between">
              <div>
                <p className="text-sm text-white/30 mb-6">football.</p>
                <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">Manchester United</h3>
                <p className="text-sm font-bold mb-6" style={{ color: "#F5F5F5" }}>Blood bleeds red.</p>
                <p className="text-white/60 italic text-justified leading-relaxed mb-8 max-w-lg">
                  I&apos;ve been a United fan since I was 5 years old. Not because
                  it was easy. Anyone who followed the post-Ferguson era knows
                  it absolutely wasn&apos;t. But that&apos;s the thing about real support:
                  it&apos;s not conditional on winning. Football is the one thing
                  that completely shuts off the designer brain.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Image src={IMAGES.mufcCrest} alt="Manchester United FC" width={40} height={40} className="grayscale object-contain" />
                <div>
                  <p className="text-xs text-white/30 mb-0.5">Supporting since</p>
                  <p className="text-sm font-bold text-white">Age 5 · Old Trafford is a cathedral.</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-square md:aspect-auto md:min-h-full overflow-hidden">
              <Image src={IMAGES.bruno} alt="Bruno Fernandes" fill className="object-cover object-top grayscale" sizes="(max-width: 768px) 100vw, 40vw" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.25) 0%, transparent 60%)" }} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #0a0a0a 0%, transparent 30%)" }} />
              <div className="absolute bottom-6 right-6 text-right">
                <p className="text-xs text-white/40 mb-1">Favourite Current Player</p>
                <p className="text-lg font-bold text-white">Bruno Fernandes</p>
                <p className="text-xs font-bold mt-0.5" style={{ color: "#F5F5F5" }}>The Captain.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Music Featured */}
        <div className="reveal mb-6 rounded-2xl overflow-hidden">
          <div className="relative grid md:grid-cols-[3fr_2fr] min-h-[380px]" style={{ background: "#0d0d0d" }}>
            <div className="relative p-8 md:p-12 flex flex-col justify-between z-10">
              <p className="absolute top-0 left-0 font-black leading-none select-none pointer-events-none" style={{ fontSize: "clamp(80px, 18vw, 180px)", color: "rgba(255,255,255,0.04)", lineHeight: 1 }}>BNXN</p>
              <p className="text-sm text-white/30 mb-6 relative">music.</p>
              <div className="relative flex-1 flex flex-col justify-center">
                <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">BNXN</h3>
                <p className="text-xs text-white/40 mb-6">Formerly Buju · BNXN the Futurist</p>
                <p className="text-white/60 italic text-justified leading-relaxed max-w-md">
                  There&apos;s a rawness to BNXN&apos;s sound that most artists spend a career chasing. He blends Afrobeats, R&amp;B, and melancholic lyricism. &ldquo;Mood&rdquo;, &ldquo;Spiritual&rdquo;, &ldquo;Kilometer&rdquo;. They hit differently at 2am.
                </p>
              </div>
              <div className="relative mt-8 pt-6 border-t border-white/10">
                <p className="text-xs text-white/30 mb-4">Listen on</p>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "Spotify", url: "https://open.spotify.com/artist/3zaDigUwjHvjOkSn0NDf9x" },
                    { label: "Apple Music", url: "https://music.apple.com/us/artist/bnxn/1347142581" },
                    { label: "YouTube", url: "https://www.youtube.com/channel/UCGCmhbMffOb80CIF8ACTfBA" },
                  ].map((platform) => (
                    <a key={platform.label} href={platform.url} target="_blank" rel="noopener noreferrer" className="text-xs border border-white/20 text-white/60 rounded-full px-4 py-2 hover:border-white/60 hover:text-white transition-colors">
                      {platform.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative hidden md:flex flex-col items-center justify-center overflow-hidden" style={{ background: "#111" }}>
              <p className="font-black text-center select-none leading-none" style={{ fontSize: "clamp(60px, 8vw, 100px)", color: "rgba(255,255,255,0.06)", writingMode: "vertical-rl", textOrientation: "mixed" }}>BNXN</p>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-8">
                {["Mood", "Spiritual", "Kilometer", "Gwagwalada", "Finesse"].map((track) => (
                  <p key={track} className="text-xs text-white/20">{track}</p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Life Mosaic */}
        <div className="grid grid-cols-6 md:grid-cols-12 gap-2 md:gap-3 auto-rows-[120px] md:auto-rows-[140px]">
          <div className="reveal col-span-3 md:col-span-4 row-span-3 relative overflow-hidden rounded-2xl group">
            <Image src="/me/gym.jpg" alt="At the gym" fill className="grayscale object-cover object-[center_20%] group-hover:scale-[1.03] transition-transform duration-700" sizes="(max-width: 768px) 50vw, 33vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="text-xs text-white/50">Discipline</p>
              <p className="text-sm font-bold text-white">The gym at 6am</p>
            </div>
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-2 bg-black rounded-2xl p-5 md:p-6 flex flex-col justify-between">
            <span className="text-2xl grayscale">&#127947;&#127998;</span>
            <div>
              <h3 className="font-bold text-white mb-1 text-sm md:text-base">Gym</h3>
              <p className="text-xs md:text-sm text-white/50 leading-relaxed">Consistency compounds. The discipline to show up on hard days bleeds directly into design.</p>
            </div>
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-2 relative overflow-hidden rounded-2xl group">
            <Image src="/me/travel.jpg" alt="Travelling" fill className="grayscale object-cover object-[center_25%] group-hover:scale-[1.03] transition-transform duration-700" sizes="(max-width: 768px) 50vw, 33vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="text-xs text-white/50">On the move</p>
              <p className="text-sm font-bold text-white">Between cities</p>
            </div>
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-1 bg-surface rounded-2xl p-4 md:p-5 flex items-center gap-3">
            <span className="text-xl grayscale">&#127918;</span>
            <div>
              <h3 className="font-bold text-[var(--ink)] text-sm">Games</h3>
              <p className="text-xs text-[var(--ink)]/40 leading-snug">Every great game is a masterclass in onboarding.</p>
            </div>
          </div>
          <div className="reveal col-span-6 md:col-span-4 row-span-2 relative overflow-hidden rounded-2xl group">
            <video autoPlay muted loop playsInline className="grayscale absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" src="/me/pullups.mp4" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-1 bg-black rounded-2xl p-4 md:p-5 flex items-center gap-3">
            <span className="text-xl grayscale">&#127925;</span>
            <div>
              <h3 className="font-bold text-white text-sm">Music</h3>
              <p className="text-xs text-white/50 leading-snug">Afrobeats for energy. Lo-fi for deep focus.</p>
            </div>
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-1 bg-surface rounded-2xl p-4 md:p-5 flex items-center gap-3">
            <span className="text-xl grayscale">&#9992;&#65039;</span>
            <div>
              <h3 className="font-bold text-[var(--ink)] text-sm">Travel</h3>
              <p className="text-xs text-[var(--ink)]/40 leading-snug">Every new city is an unsolicited UX audit.</p>
            </div>
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-2 relative overflow-hidden rounded-2xl group">
            <video autoPlay muted loop playsInline className="grayscale absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" src="/me/cable-fly.mp4" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-1 bg-black rounded-2xl p-4 md:p-5 flex items-center gap-3">
            <span className="text-xl grayscale">&#127859;</span>
            <div>
              <h3 className="font-bold text-white text-sm">Cooking</h3>
              <p className="text-xs text-white/50 leading-snug">The closest analogy to product design I&apos;ve found.</p>
            </div>
          </div>
          <div className="reveal col-span-3 md:col-span-4 row-span-1 bg-surface rounded-2xl p-4 md:p-5 flex items-center gap-3">
            <span className="text-xl grayscale">&#9997;&#127998;</span>
            <div>
              <h3 className="font-bold text-[var(--ink)] text-sm">Writing</h3>
              <p className="text-xs text-[var(--ink)]/40 leading-snug">Short fiction on African Writer. Essays on Substack.</p>
            </div>
          </div>
          <div className="reveal col-span-6 md:col-span-8 row-span-2 relative overflow-hidden rounded-2xl group">
            <video autoPlay muted loop playsInline className="grayscale absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" src="/me/bench-press.mp4" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="text-xs text-white/50">42kg dumbbells</p>
              <p className="text-sm font-bold text-white">Chest day</p>
            </div>
          </div>
          <div className="reveal hidden md:block md:col-span-4 row-span-2 relative overflow-hidden rounded-2xl group">
            <video autoPlay muted loop playsInline className="grayscale absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" src="/me/outdoor-vibe.mp4" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* Writing */}
      <section className="py-24 md:py-32 px-6 md:px-10 border-t border-[var(--border)]">
        <div className="max-w-[1400px] mx-auto">
          <div className="reveal flex items-center justify-between mb-4">
            <h2 className="text-lg text-[var(--muted)]">writing.</h2>
          </div>
          <p className="reveal text-2xl md:text-3xl font-black tracking-tight mb-12">
            Because words matter too.
          </p>

          {/* Filter tabs */}
          <div className="reveal flex gap-2 mb-8">
            {(["All", "Short Stories", "Essays"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm px-5 py-2 rounded-full border transition-colors duration-200 ${
                  activeTab === tab
                    ? "bg-white text-black border-white"
                    : "border-[var(--border)] text-[var(--ink)]/40 hover:border-[var(--ink)]/40 hover:text-[var(--ink)]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {writings.map((piece, i) => {
              const hidden =
                (activeTab === "Essays" && piece.type !== "Essays") ||
                (activeTab === "Short Stories" && piece.type !== "Short Story" && piece.type !== "Flash Fiction");
              return (
                <div
                  key={i}
                  className={`reveal flex flex-col bg-surface rounded-2xl p-7 group ${hidden ? "hidden" : ""}`}
                  style={{ transitionDelay: `${Math.min(i * 0.06, 0.4)}s` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-[var(--muted)]">{piece.type}</span>
                    <span className="text-xs text-[var(--ink)]/20">{piece.year}</span>
                  </div>
                  <h3 className="text-base font-bold text-[var(--ink)] mb-1 leading-snug">{piece.title}</h3>
                  <p className="text-xs text-[var(--ink)]/40 mb-3">{piece.publication}</p>
                  <p className="text-sm text-[var(--ink)]/50 italic leading-relaxed flex-1 mb-5">{piece.description}</p>
                  {piece.url && (
                    <a href={piece.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-[var(--ink)] group-hover:gap-3 transition-all duration-300 mt-auto">
                      <span>{piece.type === "Essays" ? "Read essays" : "Read story"}</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Now */}
      <section className="bg-surface border-y border-[var(--border)] py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid md:grid-cols-[1fr_2fr] gap-16">
          <div>
            <h2 className="reveal text-lg text-[var(--muted)] mb-4">now.</h2>
            <p className="reveal text-2xl md:text-3xl font-black tracking-tight leading-tight">
              What I&apos;m up to.
            </p>
          </div>
          <div className="space-y-0">
            {now.map((item, i) => (
              <div
                key={i}
                className="reveal flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-8 py-5 border-b border-[var(--border)] last:border-0"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <span className="text-sm text-[var(--muted)] w-28 flex-shrink-0">{item.label}</span>
                <div>
                  <p className="text-sm font-medium text-[var(--ink)]">{item.value}</p>
                  {item.sub && <p className="text-xs text-[var(--ink)]/40 mt-0.5">{item.sub}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <h2 className="reveal text-lg text-[var(--muted)] mb-4">values.</h2>
        <p className="reveal text-2xl md:text-3xl font-black tracking-tight mb-16">
          Design principles I actually live by.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {values.map((v, i) => (
            <div
              key={i}
              className="reveal bg-surface rounded-2xl p-8"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <p className="text-xs text-[var(--ink)]/20 mb-4">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-lg font-bold text-[var(--ink)] mb-3">{v.title}</h3>
              <p className="text-sm italic text-[var(--ink)]/50 leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Photo credits, required by the Creative Commons licences */}
      <p className="px-6 md:px-10 pb-12 max-w-[1400px] mx-auto text-xs text-[var(--muted)] leading-relaxed">
        Photos, cropped and shown in greyscale:{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Khaled_Hosseini,_2013_(cropped).jpg" target="_blank" rel="noopener noreferrer" className="underline">Khaled Hosseini</a>{" "}
        by Counse (<a href="https://creativecommons.org/licenses/by/2.0" target="_blank" rel="noopener noreferrer" className="underline">CC BY 2.0</a>);{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Bruno_Fernandes_Portugal,_2018.jpg" target="_blank" rel="noopener noreferrer" className="underline">Bruno Fernandes</a>{" "}
        by Alexander Veprev (<a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA 4.0</a>).
      </p>

      <Footer />
    </div>
  );
}
