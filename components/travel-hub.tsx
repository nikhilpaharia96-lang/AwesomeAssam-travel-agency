"use client";

import { useState } from "react";
import Image from "next/image";

const ICONS = {
  tour: "M4 20L10 7l4 8 2-3 4 8H4z",
  stay: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6",
  cab: "M4 16v-4l2-5h12l2 5v4H4zM4 12h16M7 16v2M17 16v2",
  boat: "M3 16h18l-3 4H6zM12 4v12M12 5l6 8h-6",
  paw: "M8 17c0-5 8-5 8 0s-8 5-8 0zM6 10v1M10 6v1M14 6v1M18 10v1",
  leaf: "M5 19C5 8 12 5 20 5c0 10-5 14-12 13M5 19l9-9",
  doc: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
  plane: "M3 13l18-8-6 16-3-6zM12 15l9-10",
};
type Icon = keyof typeof ICONS;

const MAIN: [string, Icon][] = [["Tours", "tour"], ["Stays", "stay"], ["Cabs", "cab"], ["Cruises", "boat"]];
const MORE: [string, Icon][] = [
  ["Airport pickup", "plane"], ["Wildlife safari", "paw"], ["Tea garden visits", "leaf"], ["Permit help", "doc"],
  ["Homestays", "stay"], ["Outstation cabs", "cab"], ["River ferry trips", "boat"], ["Hill treks", "tour"],
];

const img = (id: string) => `/travel-images/${id}.jpg`;
const OFFERS = [
  { tab: "Tours", title: "Culture and heritage trail", image: img("f94c5898fcc5227a6b969b303bf8a1b6") },
  { tab: "Stays", title: "Tea garden stay", image: img("e7f9c5996ffd239cb580afcbaf7b39be") },
  { tab: "Cruises", title: "Brahmaputra sunset cruise", image: img("ed65027a80e9751a36aa504460ba7694") },
  { tab: "Tours", title: "Hill retreat weekend", image: img("fa6dec2785180e3f6486b6bf762d5292") },
];
const TABS = ["All", "Tours", "Stays", "Cruises"];

const VILLAGES = [
  { name: "Sualkuchi", note: "silk weavers", image: OFFERS[0].image, tilt: "-rotate-3" },
  { name: "Salmora, Majuli", note: "potters", image: OFFERS[2].image, tilt: "rotate-2" },
  { name: "Hajo", note: "bell metal craft", image: OFFERS[1].image, tilt: "rotate-3" },
  { name: "Panimur", note: "waterfalls", image: OFFERS[3].image, tilt: "-rotate-2" },
];

const ask = (topic: string) =>
  `https://wa.me/?text=${encodeURIComponent(`Hi, I'd like to know about: ${topic}`)}`;

function Tile({ label, icon, big }: { label: string; icon: Icon; big?: boolean }) {
  return (
    <a href={ask(label)} target="_blank" rel="noopener noreferrer"
      className={`flex flex-col items-center gap-2 rounded-2xl p-3 text-center font-semibold hover:bg-emerald-50 ${big ? "bg-white text-sm shadow-sm" : "text-xs"}`}>
      <svg viewBox="0 0 24 24" className={big ? "h-10 w-10" : "h-7 w-7"} fill="none" stroke="#0F6B4F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICONS[icon]} />
      </svg>
      {label}
    </a>
  );
}

export default function TravelHub() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("All");

  return (
    <section id="travel-hub" className="relative z-10 rounded-t-[32px] bg-neutral-100 px-4 py-10 text-text-primary md:px-10 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-4 gap-2 md:gap-4">
          {MAIN.map(([l, i]) => <Tile key={l} label={l} icon={i} big />)}
        </div>

        <div className="mt-3 rounded-3xl bg-white p-3">
          <div className="grid grid-cols-4 gap-1">
            {(open ? MORE : MORE.slice(0, 4)).map(([l, i]) => <Tile key={l} label={l} icon={i} />)}
          </div>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}
            className="mx-auto mt-1 block px-6 py-1 text-sm font-semibold text-emerald-800">
            {open ? "Show less" : "Show more"}
          </button>
        </div>

        <h2 className="mt-10 text-2xl font-bold">Trip ideas</h2>
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <button key={t} type="button" onClick={() => setTab(t)} aria-pressed={tab === t}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold ${tab === t ? "border-emerald-700 bg-emerald-50 text-emerald-800" : "border-transparent bg-white"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="mt-4 flex snap-x gap-3 overflow-x-auto pb-2">
          {OFFERS.filter((o) => tab === "All" || o.tab === tab).map((o) => (
            <a key={o.title} href={ask(o.title)} target="_blank" rel="noopener noreferrer"
              className="relative h-44 w-72 shrink-0 snap-center overflow-hidden rounded-2xl">
              <Image src={o.image} alt="" fill sizes="288px" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-black/60 p-3 font-semibold text-white">{o.title}</span>
            </a>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-[#4A2E1B] p-5 text-center text-white md:p-8">
          <h2 className="text-2xl font-bold md:text-3xl">Unexplored villages of Assam</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {VILLAGES.map((v) => (
              <a key={v.name} href={ask(`${v.name} village trip`)} target="_blank" rel="noopener noreferrer"
                className={`bg-white p-2 text-neutral-900 shadow-lg motion-safe:transition-transform hover:rotate-0 ${v.tilt}`}>
                <span className="relative block aspect-[4/3]">
                  <Image src={v.image} alt="" fill sizes="(min-width:768px) 200px, 45vw" className="object-cover" />
                </span>
                <span className="mt-2 block text-sm font-bold">{v.name}</span>
                <span className="block text-xs text-neutral-600">{v.note}</span>
              </a>
            ))}
          </div>
          <p className="mt-5 text-xs text-white/70">Photos are illustrative, not of these villages.</p>
        </div>
      </div>
    </section>
  );
}
