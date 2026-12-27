"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Home", d: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { href: "/trips", label: "Trips", d: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20c0-7 12-7 12 0M17 11a3 3 0 000-6M18 15c2 1 3 2 3 5" },
  { href: "/villages", label: "Villages", d: "M3 20V11l5-4 5 4v9zM13 20h8v-7l-4-3-3 2" },
  { href: "/profile", label: "Profile", d: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-8 16-8 16 0" },
];

export default function AppNav() {
  const path = usePathname();
  const active = ITEMS.find((i) => i.href !== "/" && path.startsWith(i.href))?.href ?? "/";

  return (
    <nav aria-label="App" className="fixed inset-x-3 bottom-0 z-40 mb-[calc(0.5rem+env(safe-area-inset-bottom))] rounded-full border border-black/5 bg-white/95 shadow-2xl backdrop-blur md:hidden">
      <ul className="grid grid-cols-4">
        {ITEMS.map((i) => (
          <li key={i.href}>
            <Link href={i.href} aria-current={active === i.href ? "true" : undefined}
              className={`flex w-full flex-col items-center py-2 text-[11px] font-semibold ${active === i.href ? "text-emerald-800" : "text-neutral-500"}`}>
              <span className={`rounded-full px-4 py-0.5 ${active === i.href ? "bg-emerald-100" : ""}`}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={i.d} /></svg>
              </span>
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
