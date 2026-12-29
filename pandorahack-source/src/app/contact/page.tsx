"use client";

import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { Mail, MapPin, Check } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Sample storefront: no backend contact-form service wired up yet.
    setSubmitted(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Get in Touch" title="Contact Us" />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 shrink-0 text-emerald-500" strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold text-white">Email</h3>
              <p className="mt-1 text-sm text-zinc-500">support@pandorahack.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 shrink-0 text-emerald-500" strokeWidth={1.5} />
            <div>
              <h3 className="text-sm font-semibold text-white">Mailing Address</h3>
              <p className="mt-1 text-sm text-zinc-500">
                PandoraHack HQ
                <br />
                Address to be confirmed
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          {submitted ? (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/5 px-4 py-4 text-sm text-emerald-400">
              <Check className="h-4 w-4" /> Thanks — we&apos;ll be in touch soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-zinc-400">Name</label>
                <input
                  required
                  type="text"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">Email</label>
                <input
                  required
                  type="email"
                  className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400">Message</label>
                <textarea
                  required
                  rows={5}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2.5 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-emerald-400"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
