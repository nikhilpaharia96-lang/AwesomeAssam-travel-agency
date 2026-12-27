"use client";

import { useEffect, useState } from "react";

const ITEMS = [
  { id: "top", label: "Home", d: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { id: "travel-hub", label: "Explore", d: "M12 3a9 9 0 100 18 9 9 0 000-18zM15 9l-2 4-4 2 2-4z" },
  { id: "budget-trips", label: "Join trips", d: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-7 12-7 12 0M17 11a3 3 0 000-6M18 15c2 1 3 2 3 5" },
  { id: "villages", label: "Villages", d: "M3 20V11l5-4 5 4v9zM13 20h8v-7l-4-3-3 2" },
];

export default function AppNav() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => {
      let current = "top";
      for (const { id } of ITEMS.slice(1)) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top < window.innerHeight / 2 && r.bottom > window.innerHeight / 2) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) =>
    id === "top"
      ? window.scrollTo({ top: 0, behavior: "smooth" })
      : document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <nav aria-label="App" className="fixed inset-x-3 bottom-0 z-40 mb-[calc(0.5rem+env(safe-area-inset-bottom))] rounded-full border border-black/5 bg-white/95 shadow-2xl backdrop-blur md:hidden">
      <ul className="grid grid-cols-4">
        {ITEMS.map((i) => (
          <li key={i.id}>
            <button type="button" onClick={() => go(i.id)} aria-current={active === i.id ? "true" : undefined}
              className={`flex w-full flex-col items-center py-2 text-[11px] font-semibold ${active === i.id ? "text-emerald-800" : "text-neutral-500"}`}>
              <span className={`rounded-full px-4 py-0.5 ${active === i.id ? "bg-emerald-100" : ""}`}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={i.d} /></svg>
              </span>
              {i.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
