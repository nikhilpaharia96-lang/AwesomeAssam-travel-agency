"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function Page() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const send = async () => {
    setBusy(true);
    const { error } = await createClient().auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    setMessage(error ? error.message : "Check your email and open the link on this phone, in this browser.");
    setBusy(false);
  };

  return (
    <main className="mx-auto min-h-screen max-w-md px-4 py-12">
      <h1 className="text-3xl font-bold">Log in or sign up</h1>
      <label className="mt-6 block font-semibold">
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email"
          className="mt-1 w-full rounded-xl border border-neutral-300 p-3 font-normal" />
      </label>
      <button type="button" onClick={send} disabled={busy || !email.includes("@")}
        className="mt-4 w-full rounded-full bg-emerald-700 py-3 font-semibold text-white disabled:opacity-50">
        Email me a login link
      </button>
      <p className="mt-3 text-sm" aria-live="polite">{message}</p>
    </main>
  );
}
