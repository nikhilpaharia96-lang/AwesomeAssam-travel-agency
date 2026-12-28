"use client";

import { useState } from "react";
import Image from "next/image";

const img = (id: string) => `/travel-images/${id}.jpg`;
// DEMO listings: prices are made up. Replace with partner or real data before launch.
const ITEMS = [
  { kind: "Trips", name: "Majuli river island, 3 days", place: "Assam, India", price: 3500, image: img("b55e27b99cc7b9ac2a9880e6087c8dc7") },
  { kind: "Trips", name: "Pokhara lakes and hills, 4 days", place: "Pokhara, Nepal", price: 9000 },
  { kind: "Tours", name: "Old city walking tour", place: "Bangkok, Thailand", price: 700 },
  { kind: "Tours", name: "Kaziranga shared safari", place: "Assam, India", price: 1800, image: img("0a96943f1916d715e834aab34919e7be") },
  { kind: "Stays", name: "Backpacker dorm, per night", place: "Goa, India", price: 500 },
  { kind: "Stays", name: "Family homestay, per night", place: "Ubud, Indonesia", price: 1400 },
  { kind: "Food", name: "Home style thali", place: "Assam, India", price: 250, image: img("911f4d44cff2a44ffe3c206589fa738f") },
  { kind: "Food", name: "Street food evening", place: "Hanoi, Vietnam", price: 600 },
];
const KINDS = [["All", "tour"], ["Trips", "trek"], ["Tours", "ferry"], ["Stays", "homestay"], ["Food", "leaf"]];

export default function Explorer({ initialQuery = "", initialBudget = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [budget, setBudget] = useState(initialBudget);
  const [kind, setKind] = useState("All");
  const q = query.trim().toLowerCase();
  const list = ITEMS.filter((i) =>
    (kind === "All" || i.kind === kind) &&
    (!q || `${i.name} ${i.place}`.toLowerCase().includes(q)) &&
    (!budget || i.price <= Number(budget)));
  const field = "mt-1 w-full rounded-xl border border-neutral-300 p-3 font-normal text-neutral-900";

  return (
    <section id="explore" className="relative z-10 bg-[#F4F7F5] text-neutral-900">
      <header className="rounded-b-[2.5rem] bg-gradient-to-br from-[#0F3D2E] to-[#0B6B72] px-4 pb-8 pt-12 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-lg font-bold text-amber-300">BackpackBuddy</p>
          <h2 className="font-playfair mt-3 text-4xl font-bold md:text-6xl">Find your next trip</h2>
          <p className="mt-2 text-white/80">Trips, tours, stays and food, with room for new friends.</p>
          <div className="mt-6 grid gap-3 rounded-3xl bg-white p-4 text-sm font-semibold text-neutral-700 md:grid-cols-2">
            <label>Where to?
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="City or country" className={field} />
            </label>
            <label>My budget (₹)
              <input type="number" min={0} inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Any" className={field} />
            </label>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-6">
        <div className="grid grid-cols-5 gap-2">
          {KINDS.map(([name, icon]) => (
            <button key={name} type="button" onClick={() => setKind(name)} aria-pressed={kind === name}
              className={`flex flex-col items-center rounded-2xl border-2 bg-white py-2 text-xs font-bold ${kind === name ? "border-emerald-700" : "border-transparent"}`}>
              <Image src={`/hub/${icon}.webp`} alt="" width={56} height={56} />
              {name}
            </button>
          ))}
        </div>

        <p className="mt-6 text-sm text-neutral-600" aria-live="polite">
          {list.length ? `${list.length} demo listings. Prices are examples, not real offers.` : "Nothing matches. Try another place or a higher budget."}
        </p>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {list.map((i) => (
            <li key={i.name} className="overflow-hidden rounded-3xl bg-white shadow-md">
              <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-emerald-100 to-amber-100">
                {i.image
                  ? <Image src={i.image} alt="" fill sizes="(min-width:640px) 420px, 100vw" className="object-cover" />
                  : <Image src={`/hub/${KINDS.find((k) => k[0] === i.kind)![1]}.webp`} alt="" width={120} height={120} className="mix-blend-multiply" />}
                <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-emerald-900">{i.kind}</span>
              </div>
              <div className="p-4">
                <h2 className="font-bold">{i.name}</h2>
                <p className="text-sm text-neutral-600">{i.place}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xl font-bold">₹{i.price.toLocaleString("en-IN")}</span>
                  <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I'm interested in ${i.name} (${i.place})`)}`} target="_blank" rel="noopener noreferrer"
                    className="rounded-full bg-emerald-700 px-5 py-2 text-sm font-semibold text-white">Enquire</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
