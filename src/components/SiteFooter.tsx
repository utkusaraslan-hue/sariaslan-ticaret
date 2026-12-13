import Link from "next/link";
import { Wordmark } from "./SiteHeader";

export default function SiteFooter() {
  return (
    <footer className="bg-abyss text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Wordmark className="text-2xl" />
          <p className="mt-4 text-sm text-paper/60">Procurement Solutions</p>
        </div>
        <div className="flex flex-col gap-2 text-sm text-paper/75 sm:items-end">
          <a href="mailto:info@sariaslanticaret.com" className="hover:text-accent">
            info@sariaslanticaret.com
          </a>
          <Link href="/about" className="hover:text-accent">
            About
          </Link>
          <p className="mt-4 text-paper/40">© {new Date().getFullYear()} Sariaslan Trade</p>
        </div>
      </div>
    </footer>
  );
}
