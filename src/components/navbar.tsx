import Link from "next/link";
import { Menu } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/quiz", label: "Quiz" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-silver/20 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="rounded-full border border-gold/40 bg-gradient-to-r from-gold/20 via-transparent to-gold/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-gold-soft">
            Property Growth Guide
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-silver-soft md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-gold-soft"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-silver/30 text-silver-soft md:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

