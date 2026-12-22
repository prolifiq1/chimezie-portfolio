"use client";

export default function Contact() {
  return (
    <section id="contact" className="footer-cta px-6 md:px-10 py-24 md:py-32 rounded-t-3xl">
      <div className="max-w-4xl">
        <p className="reveal text-sm tracking-widest uppercase opacity-80 mb-6">
          Got a project?
        </p>
        <h2 className="reveal reveal-delay-1 text-4xl md:text-6xl lg:text-7xl font-serif italic leading-tight mb-8">
          Let&apos;s make something great together.
        </h2>
        <a
          href="mailto:prolifiqmexie@gmail.com"
          className="reveal reveal-delay-2 inline-block text-lg md:text-xl underline underline-offset-4 hover:opacity-80 transition-opacity"
        >
          prolifiqmexie@gmail.com
        </a>
      </div>
    </section>
  );
}
