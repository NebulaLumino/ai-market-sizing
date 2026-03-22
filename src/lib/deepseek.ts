import OpenAI from "openai";
const deepseek = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY });

export async function generateMarketSizing(params: {
  productCategory: string;
  targetGeography: string;
  pricingTier: string;
  assumedMarketShare: string;
}): Promise<string> {
  const prompt = `You are a senior market research analyst. Generate a comprehensive TAM/SAM/SOM market sizing analysis for:

**Product Category:** ${params.productCategory}
**Target Geography:** ${params.targetGeography}
**Pricing Tier:** ${params.pricingTier}
**Assumed Market Share Goal:** ${params.assumedMarketShare}

Generate a detailed market sizing report with:
1. **TAM (Total Addressable Market)** — the full global/regional market value, with data sources and assumptions
2. **SAM (Serviceable Addressable Market)** — the segment you can realistically reach, with rationale
3. **SOM (Serviceable Obtainable Market)** — realistic near-term share with your assumed penetration
4. **Top-Down Analysis** — starting from total market and narrowing down
5. **Bottom-Up Analysis** — starting from unit economics, pricing, and customer count
6. **Growth Rate Projections** — 3-5 year CAGR estimates
7. **Market Share Scenarios** — Conservative / Realistic / Optimistic scenarios

Format as clean markdown with ## headers, data tables, and bullet points. Use realistic dollar figures.`;

  const response = await deepseek.chat.completions.create({
    model: "deepseek-chat",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 2000,
  });
  return response.choices[0].message.content ?? "No output generated.";
}
