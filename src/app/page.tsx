import Image from "next/image";
import Link from "next/link";
import heroPhoto from "@/assets/stock/wheat-field-hero.jpg";

export default function Home() {
  return (
    <section className="relative -mt-16 flex min-h-screen items-end overflow-hidden bg-ink">
      <Image
        src={heroPhoto}
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/35" />
      <div className="relative mx-auto w-full max-w-6xl px-6 pb-24 text-center">
        <p className="text-sm font-medium text-paper/80">Procurement Solutions</p>
        <h1 className="mt-3 font-display text-4xl font-medium text-paper sm:text-5xl">
          You win the moment you buy.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-paper/80">
          We source the right goods and services on your behalf, at the most
          competitive price.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex h-10 w-52 items-center justify-center rounded bg-wheat text-sm font-medium text-ink transition-colors duration-300 hover:bg-wheat-dark"
          >
            Request a Quote
          </Link>
          <Link
            href="/about"
            className="inline-flex h-10 w-52 items-center justify-center rounded bg-paper text-sm font-medium text-ink-soft transition-colors duration-300 hover:bg-paper-2"
          >
            How It Works
          </Link>
        </div>
      </div>
    </section>
  );
}
