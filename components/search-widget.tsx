"use client";

import { useState } from "react";

// Collects the trip details and opens a WhatsApp enquiry.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function SearchWidget(_props: { progressRef?: React.MutableRefObject<number> }) {
  const [budget, setBudget] = useState("6000");
  const [days, setDays] = useState("3");
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [stay, setStay] = useState("Any stay");
  const [error, setError] = useState("");

  const search = () => {
    let tripDays = Number(days);
    if (checkIn || checkOut) {
      if (!checkIn || !checkOut) return setError("Choose both check-in and check-out.");
      tripDays = Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86400000) + 1;
      if (tripDays < 2) return setError("Check-out must be after check-in.");
    }
    setError("");
    const message = [
      "Hello! Please plan a trip.",
      `Location: ${location || "Anywhere"}`,
      checkIn ? `Dates: ${checkIn} to ${checkOut}` : `Days: ${tripDays}`,
      `People: ${guests}`,
      `Property: ${stay}`,
      `Budget per person: up to ₹${budget}`,
    ].join("\n");
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  };

  const field = "mt-1 w-full rounded-xl border border-border-subtle bg-white px-3 py-2 text-sm text-black";

  return (
    <div className="grid w-full max-h-[62svh] max-w-4xl grid-cols-2 overflow-y-auto items-end gap-3 rounded-3xl bg-white p-4 text-black shadow-floating md:grid-cols-4">
      <p className="col-span-2 font-display text-lg font-bold md:col-span-4">मेरा बजट · Find your trip</p>
      <label className="text-xs font-semibold">
        Location
        <select value={location} onChange={(e) => setLocation(e.target.value)} className={field}>
          <option value="">Anywhere</option>
          {["Guwahati", "Majuli", "Kaziranga", "Haflong", "Shillong"].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="text-xs font-semibold">
        Check in
        <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={field} />
      </label>
      <label className="text-xs font-semibold">
        Check out
        <input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} className={field} />
      </label>
      <label className="text-xs font-semibold">
        Participants
        <select value={guests} onChange={(e) => setGuests(e.target.value)} className={field}>
          {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>
      <label className="text-xs font-semibold">
        Property type
        <select value={stay} onChange={(e) => setStay(e.target.value)} className={field}>
          {["Any stay", "Hotel", "Apartment", "Villa", "House"].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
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
        Ask on WhatsApp
      </button>
      {error && <p role="alert" className="col-span-2 text-sm text-red-700 md:col-span-4">{error}</p>}
    </div>
  );
}
