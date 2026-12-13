import type { Metadata } from "next";
import RequestForm from "./RequestForm";

export const metadata: Metadata = {
  title: "Send a request — Sariaslan Trade",
  description: "Tell Sariaslan Trade what you need to buy.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="wide text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Tell us what you need to buy.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
          The more detail you give, the closer the first quotes will be. We
          reply by email.
        </p>
        <p className="mt-10 text-sm text-ink-soft">
          Prefer to write directly?{" "}
          <a
            href="mailto:info@sariaslanticaret.com"
            className="font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4"
          >
            info@sariaslanticaret.com
          </a>
        </p>
      </div>
      <RequestForm />
    </div>
  );
}
