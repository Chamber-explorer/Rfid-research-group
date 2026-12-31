import Link from "next/link";
import { Suspense } from "react";
import { getStripeClient } from "@/lib/stripe";


export const metadata={title:"Order status",robots:{index:false,follow:false}};
async function OrderStatus({searchParams}:{searchParams:Promise<{session_id?:string}>}) {
  const {session_id} = await searchParams;
  let paid = false;
  if (typeof session_id==="string" && session_id.startsWith("cs_") && process.env.STRIPE_SECRET_KEY) {
    try {
      const session = await getStripeClient().checkout.sessions.retrieve(session_id);
      paid = session.payment_status === "paid" && Boolean(session.metadata?.product_slug);
    } catch { /* An invalid session cannot confirm payment. */ }
  }
  return <div className="wrap section"><h1 className="text-3xl font-semibold">{paid ? "Payment confirmed" : "Payment status unavailable"}</h1>
    <p className="mt-4 text-muted">{paid ? "Thank you for your order." : "Please contact RRG if you need help with your order."}</p>
    <Link className="section-link mt-5" href="/#series">Back to the series</Link>
  </div>;
}

export default function OrderPage(props:{searchParams:Promise<{session_id?:string}>}) {
  return <Suspense fallback={<p className="wrap section">Checking payment status…</p>}><OrderStatus {...props}/></Suspense>;
}
