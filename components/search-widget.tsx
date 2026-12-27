"use client";

import { useState } from "react";

// Sends budget and days to the planner below and scrolls to the results.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function SearchWidget(_props: { progressRef?: React.MutableRefObject<number> }) {
  const [budget, setBudget] = useState("6000");
  const [days, setDays] = useState("3");

  const search = () => {
    window.dispatchEvent(
      new CustomEvent("budget-search", { detail: { budget: Number(budget), days: Number(days) } })
    );
    document.getElementById("budget")?.scrollIntoView({ behavior: "smooth" });
  };

  const field = "mt-1 w-full rounded-xl border border-border-subtle bg-white px-3 py-2 text-sm text-black";

  return (
    <div className="grid w-full max-w-3xl grid-cols-2 items-end gap-3 rounded-3xl bg-white p-4 text-black shadow-floating md:grid-cols-3">
      <p className="col-span-2 font-display text-lg font-bold md:col-span-3">मेरा बजट · Find your trip</p>
      <label className="text-xs font-semibold">
        Budget per person
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className={field}>
          {[3000, 6000, 10000, 15000, 20000].map((n) => (
            <option key={n} value={n}>Up to ₹{n.toLocaleString("en-IN")}</option>
          ))}
        </select>
      </label>
      <label className="text-xs font-semibold">
        Days
        <select value={days} onChange={(e) => setDays(e.target.value)} className={field}>
          {[2, 3, 4, 5, 6, 7].map((n) => (
            <option key={n} value={n}>{n} days</option>
          ))}
        </select>
      </label>
      <button onClick={search} className="col-span-2 rounded-full bg-accent-green px-6 py-3 font-semibold md:col-span-1">
        Search trips
      </button>
    </div>
  );
}
