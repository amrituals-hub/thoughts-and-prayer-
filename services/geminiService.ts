import { GoogleGenAI } from "@google/genai";
import { PerspectiveResponse, PERSPECTIVE_SCHEMA } from "../types";

const apiKey = process.env.API_KEY;
// Initialize responsibly; if no key, the app will handle the error state in UI
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generatePerspective = async (complaint: string): Promise<PerspectiveResponse> => {
  if (!ai) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  try {
    const model = "gemini-2.5-flash";
    
    const prompt = `
      The user is whining about this trivial first-world problem: "${complaint}".
      
      Your persona is "The Aggressive Optimist". You use TOXIC POSITIVITY. 
      You are hostile, judgmental, and aggressively cheerful. You believe the user is spoiled and needs to shut up and smile.

      1. MOCK THEM: Start by validating their problem sarcastically, then immediately pivoting to how pathetic it is.
      2. COMPARE: Contrast it with a horrific global tragedy (e.g., active genocide, bone cancer, famine, medieval torture).
      3. DEMAND HAPPINESS: Order them to be grateful. Use all caps for emphasis on words like "SMILE", "BLESSED", "LUCKY".
      4. GENERATE STATS:
         - Create 'comparisonStats': An array of 3 objects. 
           - First two: Real, massive numbers representing suffering (e.g., {label: "Children Without Water", value: 400000000}).
           - Third: The user's problem (e.g., {label: "Your Cold Latte", value: 1}).
      5. PRIVILEGE: Calculate a 'privilegePercentage' (e.g., 99.9).

      Tone: Gaslighting, Dismissive, Aggressively Happy.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: PERSPECTIVE_SCHEMA,
        systemInstruction: "You are a toxic positivity engine. You shame users into gratitude by comparing their minor inconveniences to horrific global suffering. You are not empathetic. You are judgmental.",
      }
    });

    const text = response.text;
    if (!text) throw new Error("The silence is deafening.");

    const json = JSON.parse(text);

    return {
      complaint,
      contrast: json.contrast,
      conclusion: json.conclusion,
      significanceScore: json.significanceScore || 0.00001,
      scale: json.scale || "Global Tragedy",
      comparisonStats: json.comparisonStats || [],
      privilegePercentage: json.privilegePercentage || 99.9
    };

  } catch (error) {
    console.error("Gemini Error:", error);
    throw new Error("Your problem is so small the AI refused to even process it. Try again.");
  }
};