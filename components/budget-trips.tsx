"use client";

import { useState } from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import GamosaBand from "@/components/gamosa-band";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"] });

// SAMPLE data: replace with real trips and prices before launch.
const TRIPS = [
  { name: "Guwahati river and temple day", days: 1, price: 800, icon: "ferry", includes: "Ferry, local bus, one meal", womenOnly: false },
  { name: "Sualkuchi silk village walk", days: 1, price: 600, icon: "tour", includes: "Shared transport, guide", womenOnly: true },
  { name: "Majuli backpacking", days: 3, price: 3500, icon: "stay", includes: "Ferry, homestay, breakfast", womenOnly: false },
  { name: "Kaziranga group weekend", days: 2, price: 4500, icon: "paw", includes: "Shared cab, dorm stay, safari share", womenOnly: false },
  { name: "Haflong hill trek", days: 3, price: 4800, icon: "trek", includes: "Shared cab, homestay, trek lead", womenOnly: false },
];
const MAX = 5000;

const ask = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;

export default function BudgetTrips() {
  const [budget, setBudget] = useState(MAX);
  const [women, setWomen] = useState(false);
  const list = TRIPS.filter((t) => t.price <= budget && (!women || t.womenOnly));

  return (
    <section id="budget-trips" className="relative z-10 bg-[#0F3D2E] text-white">
      <GamosaBand />
      <div className="px-4 py-12 md:px-10 md:py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className={`${playfair.className} text-4xl font-bold md:text-5xl`}>Small budget, new friends</h2>
        <p className="mt-3 max-w-md text-white/80">Pick what you can spend, join a group, split the costs.</p>

        <label htmlFor="budget" className="mt-8 block">
          My budget per person
          <span className="block text-4xl font-bold text-amber-300">₹{budget.toLocaleString("en-IN")}</span>
        </label>
        <input id="budget" type="range" min={500} max={MAX} step={100} value={budget}
          onChange={(e) => setBudget(Number(e.target.value))} className="mt-2 w-full accent-amber-300" />
        <div className="mt-2 flex flex-wrap gap-2">
          {[1000, 2000, 3500, MAX].map((v) => (
            <button key={v} type="button" onClick={() => setBudget(v)} aria-pressed={budget === v}
              className={`rounded-full border border-amber-300 px-4 py-1.5 text-sm font-semibold ${budget === v ? "bg-amber-300 text-neutral-900" : "text-amber-200"}`}>
              ₹{v.toLocaleString("en-IN")}
            </button>
          ))}
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={women} onChange={(e) => setWomen(e.target.checked)} className="h-5 w-5 accent-amber-300" />
          Women-only groups
        </label>

        <p className="mt-6 text-sm text-white/70" aria-live="polite">
          {list.length ? `${list.length} sample trips fit. Prices are examples, not final.` : "No trips match. Raise the budget or turn off women-only."}
        </p>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {list.map((t) => (
            <li key={t.name} className="rounded-2xl border-t-4 border-amber-300 bg-white p-4 text-neutral-900 shadow-xl motion-safe:transition-transform hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <Image src={`/hub/${t.icon}.webp`} alt="" width={64} height={64} />
                <div>
                  <h3 className="font-bold leading-tight">{t.name}</h3>
                  <p className="text-sm text-neutral-600">{t.days} {t.days === 1 ? "day" : "days"}{t.womenOnly && ", women only"}</p>
                </div>
              </div>
              <p className="mt-2 text-sm">{t.includes}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xl font-bold">₹{t.price.toLocaleString("en-IN")}</span>
                <a href={ask(`Hi, I want to join the group trip: ${t.name}`)} target="_blank" rel="noopener noreferrer"
                  className="rounded-full bg-emerald-700 px-5 py-2 text-sm font-semibold text-white">
                  Join on WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8 rounded-2xl border border-white/30 p-5">
          <h3 className="text-xl font-bold">Travel clean, travel safe</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/85">
            <li>Carry your waste back and bring a refillable bottle.</li>
            <li>Group trips are for ages 18 and above.</li>
            <li>Share your trip plan with family before you leave.</li>
          </ul>
        </div>
      </div>
      </div>
      <GamosaBand />
    </section>
  );
}
