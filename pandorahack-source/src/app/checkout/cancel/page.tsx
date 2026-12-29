import Link from "next/link";
import { XCircle } from "lucide-react";

export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <XCircle className="mx-auto h-12 w-12 text-zinc-500" strokeWidth={1.5} />
      <h1 className="mt-5 text-2xl font-semibold text-white">Checkout canceled</h1>
      <p className="mt-3 text-sm text-zinc-400">
        No charge was made. Your cart is still saved if you&apos;d like to try again.
      </p>
      <Link
        href="/cart"
        className="mt-8 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-emerald-400"
      >
        Return to Cart
      </Link>
    </div>
  );
}
