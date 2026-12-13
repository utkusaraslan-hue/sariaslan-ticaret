"use client";

import { useState } from "react";

const fields = [
  { name: "product", label: "Product or service", placeholder: "e.g. food-grade PET preforms, 28 mm neck", required: true },
  { name: "quantity", label: "Quantity", placeholder: "e.g. 20 tonnes, or 2 containers", required: true },
  { name: "delivery", label: "Delivery location and date", placeholder: "e.g. Mersin, by the end of March", required: false },
  { name: "company", label: "Company", placeholder: "", required: false },
] as const;

const inputClass =
  "mt-2 w-full rounded border border-ink/20 bg-paper px-4 py-3 text-ink placeholder:text-ink-soft/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

export default function RequestForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      ...fields.map((f) => `${f.label}: ${data.get(f.name) || "-"}`),
      `Details: ${data.get("details") || "-"}`,
    ];
    const subject = `Sourcing request: ${data.get("product")}`;
    window.location.href = `mailto:info@sariaslanticaret.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-foam p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className="block text-sm font-semibold">
            {f.label}
            {!f.required && <span className="font-normal text-ink-soft"> (optional)</span>}
            <input
              name={f.name}
              required={f.required}
              placeholder={f.placeholder}
              className={inputClass}
            />
          </label>
        ))}
      </div>
      <label className="mt-5 block text-sm font-semibold">
        Specification and other details <span className="font-normal text-ink-soft">(optional)</span>
        <textarea name="details" rows={4} className={inputClass} />
      </label>
      <button
        type="submit"
        className="mt-6 rounded bg-accent px-6 py-3 font-semibold text-abyss transition-colors hover:bg-accent-dark"
      >
        Send a request
      </button>
      <p className="mt-3 text-sm text-ink-soft" aria-live="polite">
        {opened
          ? "Your email app should now be open with the request filled in. Press send there to reach us."
          : "This opens your email app with the request filled in."}
      </p>
    </form>
  );
}
