import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — Sariaslan Trade",
  description: "Sariaslan Trade is a procurement partner that buys on behalf of its clients.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="wide text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        A buyer that works for you, not for the seller.
      </h1>
      <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink-soft">
        <p>
          Sariaslan Trade started in the grain trade, buying and selling in
          markets where a few percent on price decides whether a deal is worth
          doing. Today we put that experience to work for our clients across
          many categories of goods and services.
        </p>
        <p>
          We are a procurement partner. We don&apos;t sell from our own stock;
          we go to the market on your behalf, compare what suppliers offer and
          negotiate until the terms are right for you. You keep the final say
          on every order.
        </p>
      </div>
      <Link
        href="/contact"
        className="mt-12 inline-block rounded bg-accent px-6 py-3 font-semibold text-abyss transition-colors hover:bg-accent-dark"
      >
        Send a request
      </Link>
    </div>
  );
}
