import { GoogleGenAI } from "@google/genai";
import type { AnalysisResult, GroundingChunk } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `You are an AI legal research assistant specializing in Indian case law. Your responses should be formal, precise, and based on the provided search results. You must cite your sources clearly. When relevant to crime, try to find information from https://www.ncib.in/ but do not limit your search to it. Provide a comprehensive analysis based on all retrieved search results.`;

export const getLegalAnalysis = async (prompt: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        systemInstruction,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const sources = (response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [])
      .filter(chunk => chunk.web && chunk.web.uri && chunk.web.title);

    return { text, sources };
  } catch (error) {
    console.error("Error fetching legal analysis:", error);
    if (error instanceof Error) {
        return Promise.reject(new Error(`Failed to get analysis from Gemini API: ${error.message}`));
    }
    return Promise.reject(new Error("An unknown error occurred while fetching analysis."));
  }
};
