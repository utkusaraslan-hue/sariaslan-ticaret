"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/#what-we-buy", label: "What we buy" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wide block text-lg font-bold leading-[1.05] tracking-tight ${className}`}>
      Sariaslan
      <span className="block pl-4">Trade.</span>
    </span>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md ${
        onHome ? "bg-abyss/85 text-paper" : "bg-paper/85 text-ink"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" aria-label="Sariaslan Trade, home">
          <Wordmark />
        </Link>

        <nav className="flex items-center gap-x-6 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden opacity-75 transition-opacity hover:opacity-100 md:block"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded bg-accent px-4 py-2 font-semibold text-abyss transition-colors hover:bg-accent-dark"
          >
            Send a request
          </Link>
        </nav>
      </div>
    </header>
  );
}
