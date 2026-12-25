const articles = [
  {
    title: "AI in Product Design: Threat or Superpower?",
    excerpt:
      "How I use AI tools daily to accelerate research, ideation, and design execution without losing the human touch.",
    tag: "AI & Design",
  },
  {
    title: "Building Design Systems That Actually Scale",
    excerpt:
      "Lessons from building component libraries across fintech, insurtech, and proptech products.",
    tag: "Design Systems",
  },
  {
    title: "Breaking into Product Design from Nigeria",
    excerpt:
      "My journey from curiosity to shipping products used by hundreds of thousands of people across Africa.",
    tag: "Career",
  },
];

export default function Articles() {
  return (
    <section className="px-6 md:px-10 py-24">
      <div className="reveal flex items-end justify-between mb-12">
        <h2 className="text-sm text-[var(--muted)] tracking-widest uppercase">
          Articles, News &amp; Insight
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
        {articles.map((a, i) => (
          <article
            key={a.title}
            className="reveal group cursor-pointer"
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <div className="bg-[var(--surface)] rounded-2xl aspect-[4/3] mb-5 flex items-center justify-center overflow-hidden">
              <span className="text-5xl text-[var(--accent)] opacity-30 group-hover:opacity-60 transition-opacity duration-500 font-serif italic select-none">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <span className="tag-pill mb-3 inline-block">{a.tag}</span>
            <h3 className="text-lg font-medium leading-snug mb-2 group-hover:text-[var(--accent)] transition-colors duration-300">
              {a.title}
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {a.excerpt}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
