"use client";

import Image from "next/image";

const logos = [
  { src: "/logos/casava-logo.svg", alt: "Casava", w: 100 },
  { src: "/logos/kaabo-logo.png", alt: "Kaabo", w: 80 },
  { src: "/logos/bitpowr-logo.svg", alt: "Bitpowr", w: 100 },
  { src: "/logos/hydrogen-logo.svg", alt: "Hydrogen", w: 110 },
  { src: "/logos/credpal-logo.svg", alt: "CredPal", w: 90 },
];

export default function LogoMarquee() {
  return (
    <section className="py-10 bg-white border-t border-b border-black/5 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 mb-4">
        <p className="text-xs text-black/30 font-medium tracking-wide uppercase text-center">
          Worked with
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="marquee-track flex items-center gap-16 px-8">
          {[...logos, ...logos, ...logos, ...logos].map((logo, i) => (
            <div key={i} className="flex-shrink-0 opacity-30 hover:opacity-60 transition-opacity">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.w}
                height={32}
                className="h-6 md:h-7 w-auto object-contain grayscale"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
