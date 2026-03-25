import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-silver/20 bg-background/90">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-xs text-silver-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-[11px] uppercase tracking-[0.3em] text-silver-soft">
          Property Growth Guide
        </p>
        <p className="max-w-md text-[13px] text-silver-muted">
          Helping you see beyond the listing photos to the numbers, risks, and
          fundamentals that drive long-term real estate returns.
        </p>
        <div className="flex gap-4 text-[13px]">
          <Link
            href="/about"
            className="transition-colors hover:text-gold-soft"
          >
            Our Story
          </Link>
          <Link href="/blog" className="transition-colors hover:text-gold-soft">
            Articles
          </Link>
          <Link href="/faq" className="transition-colors hover:text-gold-soft">
            FAQ
          </Link>
        </div>
      </div>
      <div className="border-t border-silver/10 py-3 text-center text-[11px] text-silver-muted">
        © {new Date().getFullYear()} Property Growth Guide. Educational
        purposes only — not financial advice.
      </div>
    </footer>
  );
}

