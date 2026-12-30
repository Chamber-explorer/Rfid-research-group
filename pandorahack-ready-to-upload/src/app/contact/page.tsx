import type { Metadata } from "next";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the PandoraHack team at the RFID Research Group.",
};

export default function ContactPage() {
  return (
    <Container className="py-16">
      <p className="font-mono text-xs uppercase tracking-wider text-muted">Contact</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Get in touch</h1>
      <p className="mt-3 max-w-xl text-muted">
        For product questions, distributor inquiries, or press, reach out to
        the PandoraHack team directly.
      </p>

      <div className="mt-10 rounded-(--radius-lg) border border-border bg-surface p-8 sm:max-w-md">
        <p className="text-sm text-muted">Email</p>
        <a
          href="mailto:michelle@rfidresearchgroup.com"
          className="mt-1 block text-xl font-semibold text-accent-violet hover:underline"
        >
          michelle@rfidresearchgroup.com
        </a>
      </div>
    </Container>
  );
}
