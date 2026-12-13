import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Sariaslan Trade",
  description: "Get in touch with Sariaslan Trade.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-sm font-medium text-ink-faint">Contact</p>
      <h1 className="mt-3 font-display text-4xl font-medium">
        Tell us what you need.
      </h1>
      <p className="mt-6 text-ink-soft">
        Send us your request and we will come back with the best price we can
        find.
      </p>
      <a
        href="mailto:info@sariaslanticaret.com"
        className="mt-10 inline-flex h-10 w-52 items-center justify-center rounded bg-wheat text-sm font-medium text-ink transition-colors duration-300 hover:bg-wheat-dark"
      >
        Email Us
      </a>
      <p className="mt-4 text-sm text-ink-faint">info@sariaslanticaret.com</p>
    </div>
  );
}
