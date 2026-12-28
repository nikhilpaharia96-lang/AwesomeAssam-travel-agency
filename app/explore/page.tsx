import Explorer from "@/components/explorer";

export const metadata = { title: "Explore | BackpackBuddy" };

export default function Page({ searchParams }: { searchParams: { q?: string; budget?: string } }) {
  return (
    <main>
      <Explorer initialQuery={searchParams.q ?? ""} initialBudget={searchParams.budget ?? ""} />
    </main>
  );
}
