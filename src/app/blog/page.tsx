import type { Metadata } from "next";
import Image from "next/image";
import { bultenler } from "@/data/bultenler";
import { haberler, haberlerTarihi } from "@/data/haberler";
import { formatTarih } from "@/lib/format";

export const metadata: Metadata = {
  title: "Market Brief — Sariaslan Trade",
  description: "Daily food and agriculture market brief and news.",
};

export default function BlogPage() {
  const sonBulten = bultenler[0];

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl font-medium">Market Brief</h1>
      <p className="mt-3 text-sm text-ink-soft">
        Daily food and agriculture market brief (PDF, in Turkish).
      </p>

      {sonBulten && (
        <div className="mt-8">
          <p className="mb-3 text-sm text-ink-faint">
            {formatTarih(sonBulten.tarih)}
          </p>
          <iframe
            src={sonBulten.dosya}
            title="Market Brief"
            className="h-[150vh] w-full rounded bg-paper-2"
          />
        </div>
      )}

      {haberler.length > 0 && (
        <>
          <div className="mt-16 flex items-baseline justify-between gap-2">
            <h2 className="font-display text-xl font-medium">News</h2>
            <p className="text-sm text-ink-faint">{formatTarih(haberlerTarihi)}</p>
          </div>
          <ul className="mt-6 space-y-10">
            {haberler.map((haber) => (
              <li key={haber.link}>
                <a
                  href={haber.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex gap-4"
                >
                  {haber.gorsel && (
                    <div className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded bg-paper-2 sm:block">
                      <Image
                        src={haber.gorsel}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-ink-faint">
                      {haber.kaynak}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-medium transition-colors duration-300 group-hover:text-wheat-dark">
                      {haber.baslik}
                    </h3>
                    {haber.ozet && (
                      <p className="mt-2 text-sm text-ink-soft">{haber.ozet}</p>
                    )}
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
