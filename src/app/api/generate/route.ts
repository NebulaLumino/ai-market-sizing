import { NextRequest, NextResponse } from "next/server";
import { generateMarketSizing } from "@/lib/deepseek";

export async function POST(req: NextRequest) {
  try {
    const { productCategory, targetGeography, pricingTier, assumedMarketShare } = await req.json();
    if (!productCategory) return NextResponse.json({ error: "Product category is required." }, { status: 400 });
    const result = await generateMarketSizing({
      productCategory, targetGeography: targetGeography || "Global",
      pricingTier: pricingTier || "Mid-market", assumedMarketShare: assumedMarketShare || "1-5%",
    });
    return NextResponse.json({ result });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Failed" }, { status: 500 });
  }
}
