
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getActivitySuggestion(activity: string): Promise<string> {
  const model = "gemini-2.5-flash";
  const prompt = `Tu es un guide expert du Parc National d'Ifrane au Maroc. Un visiteur s'intéresse à l'activité suivante : '${activity}'. Donne-lui une suggestion courte et inspirante (2-3 phrases) pour un lieu ou une randonnée spécifique, en mettant en avant ce qui le rend unique. Sois engageant et utilise un ton amical.`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    return response.text.trim();

  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    throw new Error("Failed to get suggestion from AI service.");
  }
}
