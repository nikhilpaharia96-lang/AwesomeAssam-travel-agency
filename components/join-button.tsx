"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function JoinButton({ slug }: { slug: string }) {
  const [userId, setUserId] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);
  const [adult, setAdult] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return;
    const db = createClient();
    (async () => {
      const { data: { user } } = await db.auth.getUser();
      if (!user) return;
      setUserId(user.id);
      const { data } = await db.from("trip_joins").select("trip_slug").eq("trip_slug", slug).maybeSingle();
      setJoined(!!data);
    })();
  }, [slug]);

  if (!userId)
    return <Link href="/login" className="mt-8 block rounded-full border-2 border-emerald-700 py-3 text-center font-semibold text-emerald-800">Log in to request a seat</Link>;

  const toggle = async () => {
    const table = createClient().from("trip_joins");
    const { error } = joined
      ? await table.delete().eq("trip_slug", slug).eq("user_id", userId)
      : await table.insert({ trip_slug: slug, user_id: userId });
    if (error) return setMessage("That did not work. Try again.");
    setJoined(!joined);
    setMessage(joined ? "Request cancelled." : "Seat requested. It is not confirmed until the agency contacts you.");
  };

  return (
    <div className="mt-8">
      {!joined && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} className="h-5 w-5" />
          I am 18 or older
        </label>
      )}
      <button type="button" onClick={toggle} disabled={!joined && !adult}
        className="mt-3 w-full rounded-full border-2 border-emerald-700 py-3 font-semibold text-emerald-800 disabled:opacity-50">
        {joined ? "Cancel seat request" : "Request a seat"}
      </button>
      <p className="mt-2 text-sm" aria-live="polite">{message}</p>
    </div>
  );
}
