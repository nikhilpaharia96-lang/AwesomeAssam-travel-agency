import Link from "next/link";

const LINKS = [
  ["/trips", "Budget trips"], ["/villages", "Villages"], ["/profile", "My profile"],
  ["/safety", "Safety rules"], ["/privacy", "Privacy"],
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#0F3D2E] px-4 py-12 text-white md:px-10">
      <div className="mx-auto max-w-4xl">
        <p className="text-2xl font-bold">BackpackBuddy</p>
        <p className="mt-2 max-w-sm text-sm text-white/80">Budget trips, tours, stays and food around the world. Travel together and leave places clean.</p>
        <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {LINKS.map(([href, label]) => <Link key={href} href={href} className="text-sm font-semibold underline">{label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
