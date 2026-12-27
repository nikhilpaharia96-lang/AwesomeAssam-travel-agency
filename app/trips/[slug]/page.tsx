import Link from "next/link";
import JoinButton from "@/components/join-button";
import { notFound } from "next/navigation";
import { TRIPS } from "@/lib/trips";

export const generateStaticParams = () => TRIPS.map(({ slug }) => ({ slug }));

export default function Page({ params }: { params: { slug: string } }) {
  const t = TRIPS.find((x) => x.slug === params.slug);
  if (!t) notFound();
  return (
    <main className="mx-auto min-h-screen max-w-xl px-4 py-8">
      <Link href="/trips" className="font-semibold text-emerald-800">Back to trips</Link>
      <h1 className="mt-4 text-3xl font-bold">{t.name}</h1>
      <p className="mt-2 text-neutral-600">{t.days} {t.days === 1 ? "day" : "days"}{t.womenOnly && ", women only"}</p>
      <p className="mt-4 text-3xl font-bold">₹{t.price.toLocaleString("en-IN")} <span className="text-base font-normal">per person (sample price)</span></p>
      <h2 className="mt-6 text-xl font-bold">Included</h2>
      <p>{t.includes}</p>
      <h2 className="mt-6 text-xl font-bold">Before you join</h2>
      <p>Ages 18 and above. Carry your waste back and share your plan with family.</p>
      <JoinButton slug={t.slug} />
      <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I want to join the group trip: ${t.name}`)}`} target="_blank" rel="noopener noreferrer"
        className="mt-8 block rounded-full bg-emerald-700 py-3 text-center font-semibold text-white">Join on WhatsApp</a>
    </main>
  );
}
