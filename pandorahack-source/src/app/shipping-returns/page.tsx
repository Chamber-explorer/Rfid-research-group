import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "PandoraHack shipping timelines, carriers, and our 30-day return policy.",
};

export default function ShippingReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Policies" title="Shipping & Returns" />

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-400">
        <section>
          <h2 className="text-base font-semibold text-white">Shipping</h2>
          <p className="mt-2">
            Orders are processed within 1–2 business days. Standard shipping typically arrives
            in 3–7 business days domestically; expedited options are available at checkout.
            Tracking information is emailed once your order ships.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">International Orders</h2>
          <p className="mt-2">
            We ship to select international destinations. Buyers are responsible for any
            customs duties, import taxes, or restrictions in their country, including any
            applicable export-control regulations on RF and security-research hardware.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">Returns</h2>
          <p className="mt-2">
            Unopened, unused items may be returned within 30 days of delivery for a full refund.
            Opened software-defined radio and RFID/NFC research devices may be returned within
            14 days if found to be defective. Contact support@pandorahack.com to start a return.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">Damaged or Incorrect Items</h2>
          <p className="mt-2">
            If your order arrives damaged or incorrect, contact us within 7 days of delivery
            with photos of the item and packaging, and we&apos;ll arrange a replacement or
            refund.
          </p>
        </section>
      </div>
    </div>
  );
}
