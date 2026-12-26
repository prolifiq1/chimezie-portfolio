import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <p className="font-mono text-xs uppercase tracking-widest text-muted mb-4">
        404 · Not Found
      </p>
      <h1 className="text-6xl font-black text-ink mb-4">Hmm.</h1>
      <p className="text-muted mb-8">This page doesn't exist.</p>
      <Link
        href="/"
        className="font-mono text-sm bg-ink text-black px-6 py-3 hover:bg-white/85 transition-colors"
      >
        ← Back home
      </Link>
    </div>
  );
}
