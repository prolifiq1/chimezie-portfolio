"use client";

import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    slug: "casava",
    title: "Casava Insurtech",
    category: "Dashboard Design",
    image: "/casava/hero-mockup.jpg",
    color: "#1A1A1A",
  },
  {
    slug: "kaabo",
    title: "Kaabo PropTech",
    category: "UX Redesign",
    image: "/kaabo/detail-property.png",
    color: "#222222",
  },
  {
    slug: "bitpowr",
    title: "BitPowr",
    category: "Blockchain Infra",
    image: "/bitpowr/hero-mockup.jpg",
    color: "#151515",
  },
  {
    slug: "hydrogen",
    title: "Hydrogen Pay",
    category: "Fintech Design",
    image: "/hydrogen/hero-mockup.jpg",
    color: "#181818",
  },
];

export default function Work() {
  return (
    <section className="px-6 md:px-10 py-24">
      <div className="reveal flex items-center justify-between mb-12">
        <h2 className="text-sm text-[var(--muted)] tracking-widest uppercase">
          Recent work
        </h2>
        <Link
          href="/work"
          className="text-sm text-[var(--accent)] hover:underline"
        >
          See all
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-children">
        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className={`reveal project-card block`}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            <div
              className="relative aspect-[4/3] rounded-xl overflow-hidden"
              style={{ background: p.color }}
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="card-image object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between">
              <h3 className="font-medium">{p.title}</h3>
              <span className="text-sm text-[var(--muted)]">{p.category}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
