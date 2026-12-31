import { NextResponse } from "next/server";
// The original sample catalog is not connected to live sales.
export async function POST() {
  return NextResponse.json({error:"Please use the PandoraHack product checkout."},{status:410});
}
