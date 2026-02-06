import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";

let ai: GoogleGenAI | null = null;

try {
  if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
} catch (error) {
  console.error("Error initializing Gemini:", error);
}

export const getTeaRecommendation = async (userMood: string): Promise<string> => {
  if (!ai) {
    return "I'm currently taking a break to sip some tea. Please try again later (API Key missing).";
  }

  const productList = PRODUCTS.map(p => `${p.name} (${p.tasteProfile.type}, Notes: ${p.tasteProfile.notes.join(', ')})`).join('\n');

  const systemInstruction = `
    You are the 'Erischay Tea Sommelier', a calm, poetic, and knowledgeable guide. 
    Your goal is to recommend ONE specific tea from the Erischay collection based on the user's input (mood, weather, or taste preference).
    
    The Collection:
    ${productList}

    Rules:
    1. Be brief but poetic (2-3 sentences max).
    2. Use earthy, sensory language (e.g., "petrichor", "warmth", "mist").
    3. Suggest only one tea that fits best.
    4. End with a gentle invitation to try it.
    5. Do NOT use markdown formatting (no bolding, no lists), just plain text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMood,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Low latency for chat
      }
    });

    return response.text || "Let the silence of the hills guide you to our Masala Chai.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The mists are thick today. I recommend our classic Assam Kadak to find clarity.";
  }
};
