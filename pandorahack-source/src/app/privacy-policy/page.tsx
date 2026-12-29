import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PandoraHack collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" />
      <p className="mt-4 text-xs text-zinc-500">Draft policy — last updated placeholder.</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-400">
        <section>
          <h2 className="text-base font-semibold text-white">Information We Collect</h2>
          <p className="mt-2">
            We collect information you provide directly, such as your name, email address,
            shipping address, and payment details (processed securely by Stripe — we never
            store full card numbers), as well as order history and basic analytics about site
            usage.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">How We Use Information</h2>
          <p className="mt-2">
            We use your information to process orders, provide customer support, send order and
            shipping updates, and — with your consent — send occasional product updates via our
            newsletter.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">Payment Processing</h2>
          <p className="mt-2">
            Payments are processed by Stripe. PandoraHack does not store your full card number
            or CVC. See Stripe&apos;s own privacy policy for details on how they handle payment
            data.
          </p>
        </section>
        <section>
          <h2 className="text-base font-semibold text-white">Your Rights</h2>
          <p className="mt-2">
            You may request access to, correction of, or deletion of your personal data at any
            time by contacting support@pandorahack.com.
          </p>
        </section>
      </div>
    </div>
  );
}
