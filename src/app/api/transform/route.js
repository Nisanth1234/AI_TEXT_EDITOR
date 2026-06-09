import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

function buildInstruction(mode, target, tone) {
  const base =
    "You are a helpfull writing assistance. Be clear, consise, and your responses should be easily reusable. Do not add extra commenary";

  if (mode === "summarize") {
    return `${base} summarize the given text into maximum of 5 bullet points`;
  } else if (mode === "rewrite") {
    return `${base} Rewrite the given text into a ${
      tone ? tone : "simple"
    } tone. you should preseve the meaning`;
  } else {
    return `${base} Translate the given statements to ${target}. Do not change the names or products mentioned`;
  }
}

export async function POST(req) {
  const { input, mode, tone, target } = await req.json();

  const cleanedInput = input ? input.trim() : "";

  if (!cleanedInput) {
    return Response.json(
      { error: "Text Required" },
      { status: 400 }
    );
  }

  return await main(cleanedInput, mode, tone, target);
}

async function main(cleanedInput, mode, tone, target) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `${buildInstruction(mode, target, tone)}\n\n${cleanedInput}`,
    });

    console.log("Gemini Response:", response);

    return Response.json({
      output: response.text || "",
    });
  } catch (err) {
    console.log("ERROR:", err);

    return Response.json(
      { error: err.message },
      { status: 500 }
    );
  }
}