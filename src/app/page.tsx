import Image from "next/image";
import Link from "next/link";
import heroPhoto from "@/assets/stock/trade-map-hero.jpg";

const quotes = [
  { supplier: "Supplier A", price: "$1,480", lead: "30 days" },
  { supplier: "Supplier B", price: "$1,395", lead: "25 days" },
  { supplier: "Supplier C", price: "$1,520", lead: "20 days" },
  { supplier: "Supplier D", price: "$1,310", lead: "28 days", picked: true },
];

const categories = [
  {
    name: "Raw materials and commodities",
    body: "Polymers, metals, chemicals and bulk commodities, by the tonne or by the container.",
  },
  {
    name: "Packaging",
    body: "Films, preforms, cartons, labels and closures, built to your specification.",
  },
  {
    name: "Machinery and spare parts",
    body: "Production equipment, replacement parts and tooling from makers you can verify.",
  },
  {
    name: "Food and agricultural products",
    body: "Grains, oilseeds, ingredients and processed foods with the documents they need.",
  },
  {
    name: "Industrial supplies",
    body: "Consumables, safety equipment and MRO items you buy again and again.",
  },
  {
    name: "Freight and services",
    body: "Ocean and road freight, inspection and other services around the purchase.",
  },
];

const steps = [
  {
    title: "Send your request",
    body: "Tell us the product or service, quantity, specification, delivery location and when you need it.",
  },
  {
    title: "We go to market",
    body: "We find suitable suppliers, ask them to quote on the same terms and line the offers up side by side.",
  },
  {
    title: "We negotiate and check",
    body: "We push on price, payment and delivery terms, and arrange samples or supplier checks where the order needs them.",
  },
  {
    title: "You approve, we follow through",
    body: "Once you choose, we handle the contract, quality checks and shipment tracking until the goods arrive.",
  },
];

const reasons = [
  {
    title: "No stock to sell you",
    body: "We don't trade from our own inventory, so there is no product we need to push. Our job is the best deal for you.",
  },
  {
    title: "One contact for the whole purchase",
    body: "From the first quote to the day of delivery, you deal with one team instead of chasing several suppliers.",
  },
  {
    title: "You make the call",
    body: "We bring you the options and our recommendation. Nothing is ordered until you approve it.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-abyss text-paper">
        <Image
          src={heroPhoto}
          alt=""
          fill
          priority
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="relative mx-auto grid max-w-6xl gap-14 px-6 py-20 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:py-28">
          <div>
            <h1 className="wide text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
              You win the moment you buy.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/80">
              Sariaslan Trade buys on your behalf. We find suppliers, compare
              their quotes and negotiate the price for the goods and services
              you need.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded bg-accent px-6 py-3 font-semibold text-abyss transition-colors hover:bg-accent-dark"
              >
                Send a request
              </Link>
              <Link
                href="#how-it-works"
                className="rounded px-6 py-3 font-semibold text-paper ring-1 ring-paper/30 transition-colors hover:bg-paper/10"
              >
                See how it works
              </Link>
            </div>
          </div>

          <figure className="rounded-lg bg-paper p-6 text-ink sm:p-7">
            <figcaption>
              <p className="text-sm text-ink-soft">Example request</p>
              <p className="mt-1 text-lg font-semibold">
                20 t food-grade PET preforms, delivered to Mersin
              </p>
            </figcaption>
            <table className="mt-5 w-full text-left text-sm">
              <thead>
                <tr className="border-b text-ink-soft">
                  <th className="pb-2 font-normal">Quote</th>
                  <th className="pb-2 text-right font-normal">Price per tonne</th>
                  <th className="pb-2 text-right font-normal">Lead time</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((q, i) => (
                  <tr
                    key={q.supplier}
                    className={q.picked ? "quote-picked font-semibold" : "quote-row border-b"}
                    style={{ animationDelay: `${0.2 + i * 0.25}s` }}
                  >
                    <td className="py-3 pl-2">{q.supplier}</td>
                    <td className="py-3 text-right tabular-nums">{q.price}</td>
                    <td className="py-3 pr-2 text-right">{q.lead}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-sm text-ink-soft">
              Supplier D first offered $1,450. After negotiation:{" "}
              <span className="font-semibold text-accent-dark">
                $1,310, 11% below the first offer we received.
              </span>
            </p>
          </figure>
        </div>
      </section>

      <section id="what-we-buy" className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="wide max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
          What we buy for you
        </h2>
        <p className="mt-4 max-w-xl text-ink-soft">
          If your business needs it, we can source it. These are the requests
          we see most often.
        </p>
        <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <div key={c.name} className="border-t-2 border-accent pt-5">
              <dt className="text-lg font-semibold">{c.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-soft">{c.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="how-it-works" className="bg-foam">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="wide max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
            How it works
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <div className="flex items-center gap-3">
                  <span className="wide flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-abyss text-sm font-bold text-accent">
                    {i + 1}
                  </span>
                  {i < steps.length - 1 && (
                    <span aria-hidden className="hidden h-px flex-1 bg-abyss/20 md:block" />
                  )}
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-14 px-6 py-24 lg:grid-cols-[1fr_1.3fr]">
        <h2 className="wide text-3xl font-bold tracking-tight sm:text-4xl">
          We sit on your side of the table.
        </h2>
        <div className="space-y-10">
          {reasons.map((r) => (
            <div key={r.title}>
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-ink-soft">{r.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-abyss-2 text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="wide text-3xl font-bold tracking-tight sm:text-4xl">
              What do you need to buy?
            </h2>
            <p className="mt-3 max-w-lg text-paper/75">
              Send us the product, quantity and delivery location. We will come
              back with quotes.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 self-start rounded bg-accent px-7 py-3.5 font-semibold text-abyss transition-colors hover:bg-accent-dark md:self-auto"
          >
            Send a request
          </Link>
        </div>
      </section>
    </>
  );
}
