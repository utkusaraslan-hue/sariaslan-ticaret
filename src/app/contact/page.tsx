import type { Metadata } from "next";
import Image from "next/image";
import yardPhoto from "@/assets/stock/port-yard.jpg";

export const metadata: Metadata = {
  title: "Contact — Sariaslan Trade",
  description: "Get in touch with Sariaslan Trade.",
};

export default function ContactPage() {
  return (
    <div className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
      <div className="flex flex-col justify-center px-6 py-24 lg:px-16">
        <p className="text-sm font-medium text-ink-faint">Contact</p>
        <h1 className="mt-3 font-display text-4xl font-medium">
          Tell us what you need.
        </h1>
        <p className="mt-6 max-w-md text-ink-soft">
          Send us your request and we will come back with the best price we can
          find.
        </p>
        <a
          href="mailto:info@sariaslanticaret.com"
          className="mt-10 inline-flex h-10 w-52 items-center justify-center rounded bg-accent text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent-dark"
        >
          Email Us
        </a>
        <p className="mt-4 text-sm text-ink-faint">info@sariaslanticaret.com</p>
      </div>
      <div className="relative min-h-80">
        <Image
          src={yardPhoto}
          alt="Aerial view of a container ship at a port terminal"
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
    </div>
  );
}
