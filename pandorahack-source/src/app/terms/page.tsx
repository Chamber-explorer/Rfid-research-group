import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "PandoraHack's terms of service, including authorized-use requirements.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Legal" title="Terms of Service" />
      <p className="mt-4 text-xs text-zinc-500">Draft terms — last updated placeholder.</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-400">
        <section>
          <h2 className="text-base font-semibold text-white">Authorized Use Only</h2>
          <p className="mt-2">
            By purchasing from PandoraHack, you represent that you will use all products solely
            for lawful purposes: authorized security research and penetration testing with
            explicit written permission from the system or facility owner, security education,
            CTF competitions, or legitimate embedded engineering and electronics work. You agree
            not to use any product to gain unauthorized access to systems, networks, devices, or
            facilities.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">Orders & Payment</h2>
          <p className="mt-2">
            All prices are listed in USD. This storefront is currently operating in test mode —
            no real payments are processed until explicitly configured for production. Orders
            are not final until payment is confirmed.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">Export Compliance</h2>
          <p className="mt-2">
            Certain RF and security-research hardware may be subject to export control laws.
            Buyers are responsible for complying with all applicable laws in their jurisdiction.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">Limitation of Liability</h2>
          <p className="mt-2">
            PandoraHack is not liable for any misuse of products sold through this site. Products
            are provided &quot;as is&quot; for research and educational purposes.
          </p>
        </section>
      </div>
    </div>
  );
}
