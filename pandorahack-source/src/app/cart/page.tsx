"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";
import PlaceholderImage from "@/components/PlaceholderImage";
import SectionHeading from "@/components/SectionHeading";
import { formatPrice } from "@/lib/utils";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = useCartStore((s) => s.subtotal());

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Step 1 of 2" title="Your Cart" />

      {items.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-sm text-zinc-500">Your cart is empty.</p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black hover:bg-emerald-400"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <ul className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <li
                key={item.productId}
                className="flex gap-4 rounded-xl border border-white/10 bg-zinc-950 p-4"
              >
                <div className="w-24 shrink-0">
                  <PlaceholderImage seed={item.image} aspect="aspect-square" />
                </div>
                <div className="flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="text-sm font-medium text-white hover:text-emerald-400"
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-zinc-400">{formatPrice(item.price)} each</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg border border-white/10 px-2 py-1">
                      <button
                        onClick={() => setQuantity(item.productId, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="text-zinc-400 hover:text-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm text-white">{item.quantity}</span>
                      <button
                        onClick={() => setQuantity(item.productId, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="text-zinc-400 hover:text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="flex items-center gap-1 text-xs text-zinc-500 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>
                <div className="text-right text-sm font-semibold text-white">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </li>
            ))}
          </ul>

          <div className="h-fit rounded-xl border border-white/10 bg-zinc-950 p-5">
            <h2 className="text-sm font-semibold text-white">Order Summary</h2>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-zinc-400">Subtotal</span>
              <span className="text-white">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              Shipping and taxes calculated at checkout.
            </p>
            <Link
              href="/checkout"
              className="mt-5 block rounded-lg bg-white px-4 py-3 text-center text-sm font-medium text-black hover:bg-emerald-400"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className="mt-2 block text-center text-xs text-zinc-500 hover:text-white"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
