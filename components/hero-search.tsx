"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [budget, setBudget] = useState("");
  const field = "mt-1 w-full min-w-0 rounded-xl border border-neutral-300 p-2.5 text-base font-normal text-neutral-900";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/explore?${new URLSearchParams({ q, budget })}`);
      }}
      className="grid w-full max-w-2xl grid-cols-2 gap-2 rounded-3xl bg-white p-3 text-xs font-semibold text-neutral-700 shadow-2xl"
    >
      <label>Where to?
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="City or country" className={field} />
      </label>
      <label>My budget (₹)
        <input type="number" min={0} inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Any" className={field} />
      </label>
      <button type="submit" className="col-span-2 rounded-full bg-emerald-700 py-3 text-sm font-bold text-white">Find your next trip</button>
    </form>
  );
}
