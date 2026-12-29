import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { ShieldCheck, Users, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about PandoraHack's mission to equip security researchers, educators, and engineers with premium, authorized-use hardware.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Our Story" title="About PandoraHack" />

      <div className="mt-8 space-y-5 text-sm leading-relaxed text-zinc-400">
        <p>
          PandoraHack was founded by security researchers and embedded engineers who were tired
          of hunting across a dozen stores for reliable RFID, SDR, and debugging hardware. We
          curate tools that we&apos;d actually use ourselves — tested, documented, and sold with
          clear, honest specifications.
        </p>
        <p>
          Everything in our catalog is intended for authorized security research, security
          education, CTF training, and legitimate embedded engineering work. We do not condone
          or support use of any product for unauthorized access to systems or facilities you do
          not own or have explicit written permission to test.
        </p>
        <p>
          This storefront is currently a first draft — sample products, sample pricing, and test
          mode payments are clearly labeled throughout the site while we finish building out the
          full catalog.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
          <ShieldCheck className="h-6 w-6 text-emerald-500" strokeWidth={1.5} />
          <h3 className="mt-3 text-sm font-semibold text-white">Authorized Use</h3>
          <p className="mt-1 text-xs text-zinc-500">
            Every product is marketed for legitimate, authorized research and education only.
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
          <Wrench className="h-6 w-6 text-emerald-500" strokeWidth={1.5} />
          <h3 className="mt-3 text-sm font-semibold text-white">Tested Hardware</h3>
          <p className="mt-1 text-xs text-zinc-500">
            Our team evaluates every tool before it&apos;s added to the catalog.
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-zinc-950 p-5">
          <Users className="h-6 w-6 text-emerald-500" strokeWidth={1.5} />
          <h3 className="mt-3 text-sm font-semibold text-white">Built for Researchers</h3>
          <p className="mt-1 text-xs text-zinc-500">
            By practitioners, for practitioners, educators, and students.
          </p>
        </div>
      </div>
    </div>
  );
}
