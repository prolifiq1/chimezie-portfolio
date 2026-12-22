"use client";

import Link from "next/link";

const products = [
  {
    name: "Casava Microinsurance",
    desc: "Led product design for Nigeria's first licensed digital microinsurance platform, serving 500K+ customers.",
    type: "B2B Dashboard",
    year: "2023–2025",
    slug: "casava",
  },
  {
    name: "Kaabo",
    desc: "Designed the end-to-end rental experience for a PropTech startup connecting tenants with verified landlords.",
    type: "Mobile App",
    year: "2024–2025",
    slug: "kaabo",
  },
  {
    name: "Hydrogen Pay",
    desc: "Redesigned the multi-market fintech payment platform used across Africa.",
    type: "Web & Mobile",
    year: "2023",
    slug: "hydrogen",
  },
  {
    name: "CredPal",
    desc: "Designed the consumer credit card and cash wallet experience used by 350K+ users.",
    type: "Mobile App",
    year: "2021–2022",
    slug: "credpal",
  },
];

export default function ShippedProducts() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="reveal mb-10">
          <span className="section-label mb-3 block">Shipped</span>
          <h2 className="text-3xl md:text-[42px] font-bold tracking-[-0.02em] text-black leading-tight">
            Beyond the canvas
          </h2>
          <p className="text-[15px] text-black/40 mt-3 max-w-[500px]">
            Products I&apos;ve shipped that are live and serving real users today.
          </p>
        </div>

        <div className="reveal space-y-0">
          {products.map((p, i) => (
            <Link
              key={i}
              href={`/work/${p.slug}`}
              className="flex items-center gap-5 py-5 border-t border-black/8 group hover:px-2 transition-all"
            >
              <span className="text-sm text-black/20 font-mono w-6 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-base font-medium text-black group-hover:text-[#4A90FF] transition-colors truncate">
                    {p.name}
                  </h3>
                  <span className="hidden md:inline-block text-[11px] text-black/30 px-2 py-0.5 bg-[#f0f2f5] rounded-full shrink-0">
                    {p.type}
                  </span>
                </div>
                <p className="text-[13px] text-black/40 truncate">{p.desc}</p>
              </div>
              <span className="text-sm text-black/25 shrink-0 hidden md:block">{p.year}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-black/20 group-hover:text-[#4A90FF] group-hover:translate-x-1 transition-all">
                <path d="M3 13L13 3M13 3H6M13 3v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          ))}
          <div className="border-t border-black/8" />
        </div>
      </div>
    </section>
  );
}
