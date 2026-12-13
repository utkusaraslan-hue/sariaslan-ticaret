import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Sariaslan Trade",
  description: "How Sariaslan Trade sources goods and services on your behalf.",
};

const steps = [
  {
    title: "Tell us what you need",
    body: "Share the product or service, quantity, specification and delivery terms.",
  },
  {
    title: "We find the right supplier",
    body: "We research the market, compare suppliers and negotiate the most competitive price.",
  },
  {
    title: "We manage it end to end",
    body: "From contract and quality control to delivery tracking, we act as your representative.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-sm font-medium text-ink-faint">Procurement Solutions</p>
      <h1 className="mt-3 font-display text-4xl font-medium">
        We know what you need. We find the right source.
      </h1>
      <p className="mt-6 text-ink-soft">
        Sariaslan Trade researches the goods or services you need, connects you
        with the right supplier and secures the most competitive price. We do
        not sell from our own stock — at every step, we work for you.
      </p>

      <ol className="mt-16 space-y-10">
        {steps.map((step, i) => (
          <li key={step.title} className="grid grid-cols-[2.5rem_1fr]">
            <span className="font-display text-xl text-accent">{i + 1}</span>
            <div>
              <h2 className="font-display text-xl font-medium">{step.title}</h2>
              <p className="mt-2 text-sm text-ink-soft">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
