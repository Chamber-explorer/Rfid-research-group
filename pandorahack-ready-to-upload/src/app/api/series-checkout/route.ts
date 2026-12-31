import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { directPrices, series } from "@/lib/series";
import { getStripeClient } from "@/lib/stripe";

export async function POST(req: NextRequest) {
  const key = process.env.STRIPE_SECRET_KEY || "";
  const countries = (process.env.STRIPE_ALLOWED_COUNTRIES || "").split(",").map(s => s.trim().toUpperCase()).filter(Boolean);
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if ((process.env.NODE_ENV==="production" && !key.startsWith("sk_live_")) || process.env.PANDORA_CHECKOUT_ENABLED !== "true" || !key || !countries.length || !site ||
      (key.startsWith("sk_live_") && process.env.PANDORA_LIVE_CHECKOUT_ENABLED !== "true") ||
      (!key.startsWith("sk_test_") && !key.startsWith("sk_live_"))) {
    return NextResponse.json({error:"Direct checkout is not available yet. Please contact RRG."},{status:503});
  }
  let origin: string;
  try {
    origin = new URL(site).origin;
    if (req.headers.get("origin") !== origin || countries.some(c => !/^[A-Z]{2}$/.test(c))) throw new Error();
  } catch {
    return NextResponse.json({error:"Invalid checkout configuration or origin."},{status:403});
  }
  try {
    const body = await req.json();
    const product = series.find(p => p.slug === body.slug);
    const price = product ? directPrices[product.slug] : null;
    if (!product || !price || !Number.isSafeInteger(price) || price < 1) {
      return NextResponse.json({error:"This product is not available for direct checkout."},{status:400});
    }
    const session = await getStripeClient().checkout.sessions.create({
      mode:"payment",
      line_items:[{quantity:1,price_data:{
        currency:"usd",unit_amount:price,
        product_data:{name:product.name,metadata:{slug:product.slug}},
      }}],
      shipping_address_collection:{allowed_countries:countries as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[]},
      success_url:`${origin}/order?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:`${origin}/series/${product.slug}`,
      metadata:{product_slug:product.slug},
    });
    return NextResponse.json({url:session.url});
  } catch {
    return NextResponse.json({error:"Could not start checkout. Please contact RRG or try again."},{status:500});
  }
}
