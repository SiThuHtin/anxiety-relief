import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-card-bg/80 backdrop-blur-sm border-b border-primary/10 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary-dark font-semibold text-lg">
          <span className="text-2xl">🌿</span>
          <span>Anxiety Relief</span>
        </Link>
        <nav className="flex gap-6 text-sm font-medium">
          <Link
            href="/techniques"
            className="text-muted hover:text-primary transition-colors"
          >
            Techniques
          </Link>
        </nav>
      </div>
    </header>
  );
}
