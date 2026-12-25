"use client";

import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5">
        <Link href="/" className="text-sm font-medium tracking-wide uppercase">
          Joseph Chimezie
        </Link>
        <button
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center text-lg transition-transform duration-300 bg-[var(--bg)]"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          aria-label="Toggle menu"
        >
          +
        </button>
      </header>

      <div
        className={`menu-overlay fixed inset-0 z-40 bg-[var(--bg)] flex flex-col items-center justify-center gap-8 ${
          open ? "open" : ""
        }`}
      >
        <nav className="flex flex-col items-center gap-6">
          {[
            { label: "Home", href: "/" },
            { label: "Works", href: "/work" },
            { label: "About", href: "/me" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-4xl md:text-5xl font-serif italic hover:text-[var(--accent)] transition-colors line-draw"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="mailto:prolifiqmexie@gmail.com"
          className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors mt-8"
        >
          prolifiqmexie@gmail.com
        </a>
      </div>
    </>
  );
}
