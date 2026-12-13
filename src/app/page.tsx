import Image from "next/image";
import Link from "next/link";
import heroPhoto from "@/assets/stock/wheat-field-hero.jpg";
import { blogYazilari } from "@/data/blog";

export default function Home() {
  const sonYazi = blogYazilari[0];

  return (
    <>
      <section className="relative overflow-hidden bg-silo">
        <Image
          src={heroPhoto}
          alt=""
          fill
          priority
          className="object-cover opacity-60"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-silo via-silo/70 to-silo/30" />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="text-sm font-semibold tracking-widest text-wheat">
            PROCUREMENT SOLUTIONS
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-5xl font-bold leading-[1.4] text-paper sm:text-6xl">
            EN İYİ FİYATI BİZ BULALIM
          </h1>
          <p className="mt-5 max-w-lg text-paper/75">
            İhtiyacınız olan doğru mal veya hizmeti, sizin adınıza en
            rekabetçi fiyata tedarik ediyoruz.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/iletisim"
              className="bg-wheat px-6 py-3 text-sm font-semibold uppercase tracking-wide text-silo transition-colors hover:bg-wheat-light"
            >
              Teklif Al
            </Link>
            <Link
              href="/blog"
              className="border border-paper/40 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-paper transition-colors hover:border-wheat hover:text-wheat"
            >
              Günlük Özet
            </Link>
          </div>
        </div>
      </section>

      {sonYazi && (
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink/50">
            Piyasa Haberleri
          </p>
          <Link
            href={`/blog/${sonYazi.slug}`}
            className="group mt-4 grid gap-0 overflow-hidden border border-line bg-paper-2 sm:grid-cols-[1.1fr_1fr]"
          >
            <div className="relative aspect-[16/10] sm:aspect-auto">
              {sonYazi.resim && (
                <Image
                  src={sonYazi.resim}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              )}
            </div>
            <div className="flex flex-col justify-center p-8">
              <span className="text-xs font-semibold uppercase tracking-wide text-rust">
                Haber
              </span>
              <span className="mt-2 font-display text-2xl font-medium leading-snug group-hover:text-wheat">
                {sonYazi.baslik}
              </span>
              <span className="mt-3 text-sm text-ink/60">{sonYazi.ozet}</span>
            </div>
          </Link>
        </section>
      )}
    </>
  );
}
