const VILLAGES = [
  ["Sualkuchi", "Known for silk weaving."],
  ["Salmora, Majuli", "Known for pottery made without a wheel."],
  ["Hajo", "Known for temples and bell metal craft."],
  ["Panimur", "Known for its waterfall in Dima Hasao."],
];

export const metadata = { title: "Villages of Assam | Assam Travel Agency" };

export default function Page() {
  return (
    <main className="min-h-screen bg-[#4A2E1B] px-4 py-10 text-white">
      <div className="mx-auto max-w-xl">
        <h1 className="text-3xl font-bold text-amber-200">Villages of Assam</h1>
        <ul className="mt-6 space-y-3">
          {VILLAGES.map(([name, note]) => (
            <li key={name} className="rounded-2xl bg-white p-4 text-neutral-900">
              <h2 className="text-lg font-bold">{name}</h2>
              <p className="text-sm">{note}</p>
              <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I'd like to visit ${name}`)}`} target="_blank" rel="noopener noreferrer"
                className="mt-2 inline-block font-semibold text-emerald-800">Ask about a visit</a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
