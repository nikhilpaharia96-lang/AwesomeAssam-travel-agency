"use client";

import { useState } from "react";
import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import GamosaBand from "@/components/gamosa-band";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600", "700"] });

type Icon = "tour" | "stay" | "cab" | "boat" | "plane" | "paw" | "leaf" | "doc" | "homestay" | "outcab" | "ferry" | "trek";

const MAIN: [string, Icon][] = [["Tours", "tour"], ["Stays", "stay"], ["Cabs", "cab"], ["Cruises", "boat"]];
const MORE: [string, Icon][] = [
  ["Airport pickup", "plane"], ["Wildlife safari", "paw"], ["Tea garden visits", "leaf"], ["Permit help", "doc"],
  ["Homestays", "homestay"], ["Outstation cabs", "outcab"], ["River ferry trips", "ferry"], ["Hill treks", "trek"],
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
  { name: "Panimur", note: "waterfalls", image: "/hub/panimur.webp", tilt: "-rotate-2" },
];

const ask = (topic: string) =>
  `https://wa.me/?text=${encodeURIComponent(`Hi, I'd like to know about: ${topic}`)}`;

function Tile({ label, icon, big }: { label: string; icon: Icon; big?: boolean }) {
  return (
    <a href={ask(label)} target="_blank" rel="noopener noreferrer"
      className={`flex flex-col items-center gap-2 rounded-2xl p-1.5 text-center font-semibold hover:bg-emerald-50 ${big ? "bg-white text-sm shadow-sm" : "text-xs"}`}>
      <Image src={`/hub/${icon}.webp`} alt="" width={120} height={120}
        className={`mix-blend-multiply ${big ? "h-16 w-16 md:h-24 md:w-24" : "h-14 w-14 md:h-20 md:w-20"}`} />
      {label}
    </a>
  );
}

export default function TravelHub() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("All");

  return (
    <section id="travel-hub" className="relative z-10 rounded-t-[32px] bg-[#F3F7F1] px-4 py-10 text-text-primary md:px-10 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-3xl md:aspect-[21/9]">
          <Image src="/hub/banner.webp" alt="Illustration of tea gardens beside the Brahmaputra at sunrise" fill sizes="(min-width:896px) 896px, 100vw" className="object-cover object-[70%_center]" />
          <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent" />
          <h2 className={`${playfair.className} absolute left-5 top-5 max-w-[14rem] text-3xl font-bold text-[#0F3D2E] leading-tight md:max-w-sm md:text-5xl`}>Where will Assam take you?</h2>
        </div>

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

        <h2 className={`${playfair.className} mt-10 text-3xl font-bold text-[#0F3D2E]`}>Trip ideas</h2>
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
              className="relative h-52 w-72 shadow-lg shrink-0 snap-center overflow-hidden rounded-2xl">
              <Image src={o.image} alt="" fill sizes="288px" className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12 font-semibold text-white">{o.title}</span>
            </a>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-xl"><GamosaBand /></div>
        <div id="villages" className="mt-8 scroll-mt-20 rounded-3xl bg-[#4A2E1B] p-5 text-center text-white md:p-8">
          <h2 className={`${playfair.className} text-3xl font-bold text-amber-200 md:text-4xl`}>Unexplored villages of Assam</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {VILLAGES.map((v) => (
              <a key={v.name} href={ask(`${v.name} village trip`)} target="_blank" rel="noopener noreferrer"
                className={`relative rounded-sm bg-white p-2 pb-3 text-neutral-900 shadow-xl before:absolute before:-top-2 before:left-1/2 before:z-10 before:h-4 before:w-12 before:-translate-x-1/2 before:bg-amber-100/80 hover:scale-105 motion-safe:transition-transform hover:rotate-0 ${v.tilt}`}>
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
