import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateContent(prompt: string, modelName: string = "gemini-3-flash-preview") {
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
}

export async function generateWithSearch(prompt: string, modelName: string = "gemini-3-flash-preview") {
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        toolConfig: { includeServerSideToolInvocations: true }
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini Search Error:", error);
    throw error;
  }
}
