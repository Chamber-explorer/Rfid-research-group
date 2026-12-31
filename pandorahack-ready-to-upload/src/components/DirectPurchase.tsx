"use client";

import { useState } from "react";
import {enquire} from "@/lib/series";
import { ArrowUpRight } from "lucide-react";

export default function DirectPurchase({ slug, price, name }: {slug:string; price:number|null; name:string}) {
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  async function checkout() {
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/series-checkout", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slug})});
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout is unavailable.");
      window.location.assign(data.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout is unavailable.");
      setBusy(false);
    }
  }
  return (
    <div className="purchase-card">
      
      
      {price !== null ? <>
        <p>USD {(price/100).toFixed(2)}</p>
        <button className="primary" type="button" disabled={busy} onClick={checkout}>{busy ? "Opening checkout…" : "Buy direct"} <ArrowUpRight size={16}/></button>
      </> : <>
        <p>Pricing and release dates have not been announced.</p>
        <a className="primary" href={enquire(name,"Could you share availability and pricing for "+name+"?\n\nRegion: \nQuantity: ")}>Ask about {name} <ArrowUpRight size={16}/></a>
      </>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
