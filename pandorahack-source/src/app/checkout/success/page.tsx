"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" strokeWidth={1.5} />
      <h1 className="mt-5 text-2xl font-semibold text-white">Order placed (test mode)</h1>
      <p className="mt-3 text-sm text-zinc-400">
        Thanks for testing the checkout flow. This was a Stripe test-mode transaction — no real
        payment was processed. You&apos;ll see order confirmation emails once email delivery is
        configured.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-emerald-400"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
