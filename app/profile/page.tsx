"use client";

import { useEffect, useState } from "react";

const FIELDS = [["name", "Name"], ["college", "College or city"], ["likes", "Places you want to see"]];

export default function Page() {
  const [data, setData] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState("");

  useEffect(() => {
    try { setData(JSON.parse(localStorage.getItem("profile") || "{}")); } catch {}
  }, []);

  const save = () => {
    try { localStorage.setItem("profile", JSON.stringify(data)); setSaved("Saved on this phone."); }
    catch { setSaved("Could not save on this browser."); }
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 py-10">
      <h1 className="text-3xl font-bold">Your profile</h1>
      <p className="mt-2 text-sm text-neutral-600">Login is not available yet. This stays only on your phone.</p>
      {FIELDS.map(([key, label]) => (
        <label key={key} className="mt-4 block font-semibold">
          {label}
          <input value={data[key] || ""} onChange={(e) => { setData({ ...data, [key]: e.target.value }); setSaved(""); }}
            className="mt-1 w-full rounded-xl border border-neutral-300 p-3 font-normal" />
        </label>
      ))}
      <button type="button" onClick={save} className="mt-6 w-full rounded-full bg-emerald-700 py-3 font-semibold text-white">Save profile</button>
      <p className="mt-3 text-sm" aria-live="polite">{saved}</p>
    </main>
  );
}
