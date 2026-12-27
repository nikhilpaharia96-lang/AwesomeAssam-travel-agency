"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

const FIELDS = [["name", "Name"], ["city", "College or city"], ["likes", "Places you want to see"]] as const;

export default function Page() {
  const [userId, setUserId] = useState<string | null>();
  const [data, setData] = useState({ name: "", city: "", likes: "" });
  const [message, setMessage] = useState("");
  const [canSave, setCanSave] = useState(false);

  useEffect(() => {
    const db = createClient();
    (async () => {
      const { data: { user } } = await db.auth.getUser();
      setUserId(user?.id ?? null);
      if (!user) return;
      const { data: row, error } = await db.from("profiles").select("name, city, likes").eq("id", user.id).maybeSingle();
      if (error) return setMessage("Could not load your profile. Reload the page.");
      if (row) setData(row);
      setCanSave(true);
    })();
  }, []);

  if (userId === undefined) return <main className="min-h-screen p-10">Loading…</main>;
  if (userId === null)
    return (
      <main className="min-h-screen p-10">
        <Link href="/login" className="font-semibold text-emerald-800 underline">Log in to see your profile</Link>
      </main>
    );

  const save = async () => {
    const { error } = await createClient().from("profiles").upsert({ id: userId, ...data });
    setMessage(error ? "Could not save. Try again." : "Profile saved.");
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 py-10">
      <h1 className="text-3xl font-bold">Your profile</h1>
      {FIELDS.map(([key, label]) => (
        <label key={key} className="mt-4 block font-semibold">
          {label}
          <input value={data[key]} maxLength={200} onChange={(e) => { setData({ ...data, [key]: e.target.value }); setMessage(""); }}
            className="mt-1 w-full rounded-xl border border-neutral-300 p-3 font-normal" />
        </label>
      ))}
      <button type="button" onClick={save} disabled={!canSave} className="mt-6 w-full rounded-full bg-emerald-700 py-3 font-semibold text-white disabled:opacity-50">Save profile</button>
      <button type="button" onClick={async () => { await createClient().auth.signOut(); location.href = "/login"; }} className="mt-3 w-full py-2 font-semibold">Log out</button>
      <p className="mt-3 text-sm" aria-live="polite">{message}</p>
    </main>
  );
}
