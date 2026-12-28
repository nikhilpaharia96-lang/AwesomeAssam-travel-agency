export const metadata = { title: "Safety rules | Assam Travel Agency" };

const RULES = [
  "Group trips are for ages 18 and above.",
  "A seat request is not a booking until the agency confirms it.",
  "Before paying, ask for the full price, what is included and the cancellation terms in writing.",
  "Share your trip plan and the trip leader’s number with your family.",
  "Do not share OTPs or passwords with anyone.",
  "Carry your waste back and respect local customs.",
  "In an emergency in India, call 112.",
];

export default function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-xl px-4 py-10">
      <h1 className="text-3xl font-bold">Safety rules</h1>
      <ul className="mt-6 list-disc space-y-3 pl-5">{RULES.map((r) => <li key={r}>{r}</li>)}</ul>
    </main>
  );
}
