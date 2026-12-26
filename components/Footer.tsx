"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--surface)] text-[var(--ink)] px-6 md:px-10 py-12 border-t border-[var(--border)]">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="flex flex-col md:flex-row gap-6 text-sm">
          <Link href="/" className="hover:text-[var(--muted)] transition-colors">
            Home
          </Link>
          <Link href="/work" className="hover:text-[var(--muted)] transition-colors">
            Works
          </Link>
          <Link href="/me" className="hover:text-[var(--muted)] transition-colors">
            About
          </Link>
          <a
            href="https://www.linkedin.com/in/onuchukwu-joseph-589912148"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--muted)] transition-colors"
          >
            LinkedIn
          </a>
        </div>

        <p className="text-sm opacity-50">
          &copy; {new Date().getFullYear()} Joseph Chimezie. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
