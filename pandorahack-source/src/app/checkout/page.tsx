"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";
import SectionHeading from "@/components/SectionHeading";
import PlaceholderImage from "@/components/PlaceholderImage";
import { formatPrice } from "@/lib/utils";
import { AlertTriangle, Lock } from "lucide-react";

export default function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Checkout is unavailable right now.");
        return;
      }
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      setError("Something went wrong starting checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <SectionHeading title="Checkout" align="center" />
        <p className="mt-6 text-sm text-zinc-500">
          Your cart is empty — add something before checking out.
        </p>
        <Link
          href="/shop"
          className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-emerald-400"
        >
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Step 2 of 2" title="Checkout" />

      <div className="mt-8 rounded-xl border border-white/10 bg-zinc-950 p-5">
        <ul className="divide-y divide-white/10">
          {items.map((item) => (
            <li key={item.productId} className="flex items-center gap-4 py-3">
              <div className="w-14 shrink-0">
                <PlaceholderImage seed={item.image} aspect="aspect-square" />
              </div>
              <div className="flex-1 text-sm text-white">{item.name}</div>
              <div className="text-sm text-zinc-400">x{item.quantity}</div>
              <div className="w-20 text-right text-sm font-medium text-white">
                {formatPrice(item.price * item.quantity)}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-sm">
          <span className="text-zinc-400">Subtotal</span>
          <span className="font-semibold text-white">{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-1 text-xs text-zinc-500">
          Final total, shipping, and tax are calculated securely by Stripe on the next step.
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs text-amber-300">
        <AlertTriangle className="h-4 w-4 shrink-0" />
        Test mode: payments are processed with Stripe test keys. No real charges will occur
        until this store is switched to live mode.
      </div>

      {error ? (
        <div className="mt-4 rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      ) : null}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-medium text-black hover:bg-emerald-400 disabled:opacity-60"
      >
        <Lock className="h-4 w-4" />
        {loading ? "Redirecting to secure payment…" : "Pay with Stripe (Test Mode)"}
      </button>

      <Link href="/cart" className="mt-3 block text-center text-xs text-zinc-500 hover:text-white">
        Back to cart
      </Link>
    </div>
  );
}
