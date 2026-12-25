const services = [
  {
    title: "UX Strategy",
    icon: `  ┌─────┐\n  │ ◆ ◇ │\n  │ ◇ ◆ │\n  └─────┘`,
    tags: ["Research", "Mapping", "Flows", "Direction"],
  },
  {
    title: "Product Design",
    icon: `  ╭──────╮\n  │ Aa   │\n  │  ■□  │\n  ╰──────╯`,
    tags: ["UI/UX", "Systems", "Prototyping", "Visual Design"],
  },
  {
    title: "Design Systems",
    icon: `  ⬡─────⬡\n  │ { } │\n  │ ═══ │\n  ⬡─────⬡`,
    tags: ["Components", "Tokens", "Consistency", "Scale"],
  },
];

export default function Services() {
  return (
    <section className="px-6 md:px-10 py-24">
      <h2 className="reveal text-sm text-[var(--muted)] tracking-widest uppercase mb-16">
        What I do
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="reveal service-card bg-[var(--surface)] rounded-2xl p-8 flex flex-col gap-6"
            style={{ transitionDelay: `${i * 0.12}s` }}
          >
            <pre className="text-[var(--accent)] text-xs leading-tight font-mono select-none">
              {s.icon}
            </pre>
            <h3 className="font-serif text-2xl italic">{s.title}</h3>
            <div className="flex flex-wrap gap-2 mt-auto">
              {s.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
