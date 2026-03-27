import { NextResponse } from "next/server";
import { z } from "zod";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { portfolio } from "@/content/portfolio";

const BodySchema = z.object({
  prompt: z.string().min(1).max(2000),
});

export async function POST(req: Request) {
  try {
    const json = await req.json().catch(() => null);
    const parsed = BodySchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing GOOGLE_GENERATIVE_AI_API_KEY" },
        { status: 500 },
      );
    }

    const siteContext = JSON.stringify(portfolio, null, 2);
    const result = await generateText({
      model: google("gemini-flash-latest"),
      system:
        "Sen bu portföy sitesinin asistanısın. Sadece verilen PORTFOLIO_CONTEXT içeriğine dayanarak cevap ver. " +
        "Eğer bilgi yoksa, uydurma; kullanıcıdan hangi bilgiyi eklememizi istediğini sor. " +
        "Cevapları Türkçe ver ve kısa/öz ol.",
      prompt:
        `PORTFOLIO_CONTEXT:\n${siteContext}\n\n` +
        `KULLANICI_SORUSU:\n${parsed.data.prompt}`,
    });

    return NextResponse.json({ text: result.text });
  } catch (err: any) {
    const message =
      typeof err?.message === "string" ? err.message : "AI request failed";
    const status =
      typeof err?.statusCode === "number" ? err.statusCode : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

