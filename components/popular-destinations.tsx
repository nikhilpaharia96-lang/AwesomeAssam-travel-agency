"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import GamosaBand from "@/components/gamosa-band";

const img = (id: string) => `/travel-images/${id}.jpg`;
const PLACES = [
  { name: "Kaziranga", type: "Wildlife", note: "Home of the one-horned rhino", km: "200", season: "Nov to Apr", href: "/trips/kaziranga-group-weekend", image: img("918a169bbf090069562831cff42108b1") },
  { name: "Majuli", type: "Culture", note: "River island of satras and mask makers", km: "300", season: "Oct to Mar", href: "/trips/majuli-backpacking", image: img("b55e27b99cc7b9ac2a9880e6087c8dc7") },
  { name: "Kamakhya", type: "Culture", note: "Hilltop Shakti temple in Guwahati", km: "8", season: "Oct to Mar", href: "https://wa.me/?text=Hi%2C%20I%20want%20to%20visit%20Kamakhya", image: img("b917fdc63744ad30426969f6d5402ce8") },
  { name: "Haflong", type: "Hills", note: "Green hills and a lake in Dima Hasao", km: "300", season: "Oct to Apr", href: "/trips/haflong-hill-trek", image: img("bbd7a6fd1334471c8a774dcd5c4cf27b") },
  { name: "Sivasagar", type: "Culture", note: "Ahom-era temples and tanks", km: "360", season: "Oct to Mar", href: "https://wa.me/?text=Hi%2C%20I%20want%20to%20know%20about%20Sivasagar", image: img("1babc905994f380026708c0f1c038d8c") },
  { name: "Manas", type: "Wildlife", note: "Forests near the Bhutan hills", km: "140", season: "Nov to Apr", href: "https://wa.me/?text=Hi%2C%20I%20want%20to%20know%20about%20Manas", image: img("0fa4c41f84e6f6e70057623bc670741c") },
  { name: "Jorhat", type: "Tea", note: "Walk through working tea gardens", km: "300", season: "Oct to Apr", href: "https://wa.me/?text=Hi%2C%20I%20want%20to%20know%20about%20Jorhat", image: img("e7f9c5996ffd239cb580afcbaf7b39be") },
  { name: "Brahmaputra Cruise", type: "River", note: "Sunset on the river", km: "5", season: "Oct to Mar", href: "https://wa.me/?text=Hi%2C%20I%20want%20to%20know%20about%20Brahmaputra%20Cruise", image: img("ed65027a80e9751a36aa504460ba7694") },
];
const TYPES = ["All", "Wildlife", "Culture", "Hills", "Tea", "River"];

export default function PopularDestinations() {
  const rail = useRef<HTMLUListElement>(null);
  const [type, setType] = useState("All");
  const [progress, setProgress] = useState(0);
  const onScroll = () => {
    const el = rail.current;
    if (el) setProgress(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
  };
  const move = (dir: number) =>
    rail.current?.scrollBy({ left: dir * rail.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section id="popular-destinations" className="w-full bg-gradient-to-b from-[#0F3D2E] to-[#06241A] text-white">
      <GamosaBand />
      <div className="py-14 md:py-20">
      <p className="px-4 text-xs font-bold uppercase tracking-[0.25em] text-amber-300 md:px-10">Explore Assam</p>
      <div className="mt-2 flex items-end justify-between px-4 md:px-10">
        <h2 className="font-playfair text-3xl font-bold md:text-5xl">Popular destinations</h2>
        <div className="hidden gap-3 md:flex">
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => move(d)} aria-label={d < 0 ? "Previous" : "Next"}
              className="h-11 w-11 rounded-full border border-amber-300 text-amber-300">{d < 0 ? "←" : "→"}</button>
          ))}
        </div>
      </div>

      <p className="mt-2 px-4 text-xs text-white/70 md:px-10">Demo listing: distances, seasons and photos are illustrative.</p>

      <div className="mt-4 flex gap-2 overflow-x-auto px-4 md:px-10">
        {TYPES.map((t) => (
          <button key={t} type="button" onClick={() => { setType(t); setProgress(0); rail.current?.scrollTo({ left: 0 }); }} aria-pressed={type === t}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${type === t ? "bg-amber-300 text-neutral-900" : "border border-white/25 text-white"}`}>
            {t} <span className="opacity-60">{t === "All" ? PLACES.length : PLACES.filter((p) => p.type === t).length}</span>
          </button>
        ))}
      </div>

      <ul ref={rail} onScroll={onScroll} className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 md:scroll-px-10 md:px-10">
        {PLACES.filter((p) => type === "All" || p.type === type).map((p) => (
          <li key={p.name} className="w-[78vw] shrink-0 snap-start sm:w-[45vw] md:w-80">
            <Link href={p.href} className="group relative block aspect-[3/4] overflow-hidden rounded-t-[10rem] rounded-b-3xl border border-amber-300/60 shadow-2xl motion-safe:transition-transform active:scale-[0.98]">
              <Image src={p.image} alt={p.name} fill sizes="(max-width: 768px) 78vw, 320px"
                className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-110" />
              <span className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-emerald-900">{p.type}</span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 pt-20 text-white">
                <span className="font-playfair block text-3xl font-bold">{p.name}</span>
                <span className="mt-1 block text-sm">{p.note}</span>
                <span className="mt-2 block text-xs text-amber-200">About {p.km} km from {p.name === "Kamakhya" ? "Guwahati station" : "Guwahati"} · Best {p.season}</span>
                <span className="mt-3 inline-block rounded-full bg-amber-300 px-4 py-1.5 text-sm font-bold text-neutral-900">
                  {p.href.startsWith("/") ? "View trip" : "Ask on WhatsApp"}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="mx-auto mt-3 h-1 w-32 overflow-hidden rounded-full bg-white/20">
        <div className="h-full w-1/3 rounded-full bg-amber-300" style={{ transform: `translateX(${progress * 200}%)` }} />
      </div>
      </div>
      <GamosaBand />
    </section>
  );
}
