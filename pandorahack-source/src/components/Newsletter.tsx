"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Sample storefront: no backend subscription service wired up yet.
    if (email.trim()) setSubmitted(true);
  }

  return (
    <section className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <Mail className="mx-auto h-8 w-8 text-emerald-500" strokeWidth={1.5} />
        <h2 className="mt-4 text-2xl font-semibold text-white">Stay in the loop</h2>
        <p className="mt-2 text-sm text-zinc-400">
          New arrivals, restocks, and research guides — no spam, unsubscribe anytime.
        </p>
        {submitted ? (
          <div className="mt-6 inline-flex items-center gap-2 text-emerald-400 text-sm">
            <Check className="h-4 w-4" /> Thanks — you&apos;re on the list.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-md gap-2">
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-full border border-white/10 bg-black px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500/50 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:bg-emerald-400"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
