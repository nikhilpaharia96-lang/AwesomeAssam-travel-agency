"use client";

import { useEffect, useState } from "react";

// DEMO figures in rupees per person from Guwahati. Replace with real quotes before launch.
// travel = return transport; stay, food = per day or night; fun = entry fees and local rides.
const TRIPS = [
  { name: "Guwahati city & Kamakhya", days: 2, travel: 300, stay: 600, food: 350, fun: 500 },
  { name: "Majuli island", days: 3, travel: 1200, stay: 700, food: 350, fun: 800 },
  { name: "Kaziranga safari", days: 3, travel: 900, stay: 1000, food: 450, fun: 2500 },
  { name: "Haflong hills", days: 4, travel: 1100, stay: 800, food: 400, fun: 1200 },
  { name: "Shillong (Meghalaya)", days: 3, travel: 800, stay: 900, food: 450, fun: 1000 },
];

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const total = (t: (typeof TRIPS)[number]) => t.travel + t.stay * (t.days - 1) + t.food * t.days + t.fun;

export default function BudgetPlanner() {
  const [budget, setBudget] = useState(6000);
  const [days, setDays] = useState(3);
  const [extra, setExtra] = useState({ location: "", guests: 1, stay: "Any stay", checkIn: "", checkOut: "" });

  useEffect(() => {
    const onSearch = (e: Event) => {
      const { budget, days, ...rest } = (e as CustomEvent<{ budget: number; days: number; location: string; guests: number; stay: string; checkIn: string; checkOut: string }>).detail;
      setExtra(rest);
      setBudget(budget);
      setDays(days);
    };
    window.addEventListener("budget-search", onSearch);
    return () => window.removeEventListener("budget-search", onSearch);
  }, []);
  const places = TRIPS.filter((t) => t.name.includes(extra.location));
  const fits = places.filter((t) => t.days <= days && total(t) <= budget).sort((a, b) => total(b) - total(a));
  const longEnough = places.filter((t) => t.days <= days);
  const cheapest = longEnough.length ? Math.min(...longEnough.map(total)) : 0;

  return (
    <section id="budget" className="relative z-10 bg-[#0f2a22] px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-display text-3xl font-bold md:text-5xl">मेरा बजट · My Budget</h2>
        <p className="mt-3 text-center">Tell us your money and days. See where you can go.</p>

        <div className="mx-auto mt-10 grid max-w-2xl gap-6 md:grid-cols-2">
          <label className="block">
            Budget per person: <b>{rupees(budget)}</b>
            <input type="range" min={1000} max={20000} step={500} value={budget} onChange={(e) => setBudget(Number(e.target.value))} className="mt-2 w-full" />
          </label>
          <label className="block">
            Days: <b>{days}</b>
            <input type="range" min={1} max={7} value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-2 w-full" />
          </label>
        </div>

        <div aria-live="polite" className="mt-10 grid gap-4 md:grid-cols-3">
          {fits.map((t) => (
            <article key={t.name} className="rounded-3xl bg-white p-5 text-black">
              <h3 className="font-display text-xl font-bold">{t.name}</h3>
              <p className="text-2xl font-bold">{rupees(total(t))}</p>
              {extra.guests > 1 && <p className="text-sm font-semibold">{rupees(total(t) * extra.guests)} for {extra.guests} people</p>}
              <p className="text-sm">
                {t.days} days · travel {rupees(t.travel)} · stay {rupees(t.stay * (t.days - 1))} · food {rupees(t.food * t.days)} · activities {rupees(t.fun)}
              </p>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`Hello! I am interested in ${t.name}, ${t.days} days, about ${rupees(total(t))} per person. People: ${extra.guests}. Stay: ${extra.stay}.${extra.checkIn ? ` Dates: ${extra.checkIn} to ${extra.checkOut}.` : ""}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block rounded-full bg-accent-green px-4 py-2 text-sm font-semibold"
              >
                Ask on WhatsApp
              </a>
            </article>
          ))}
        </div>

        {fits.length === 0 && (
          <p className="mt-6 text-center">
            {longEnough.length
              ? `Save ${rupees(cheapest - budget)} more and your first trip is possible.`
              : "Try at least 2 days."}
          </p>
        )}
        <p className="mt-8 text-center text-xs">Demo estimates only, not real prices or an offer.</p>
      </div>
    </section>
  );
}
