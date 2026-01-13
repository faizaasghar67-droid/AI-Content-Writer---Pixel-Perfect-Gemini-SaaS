
import { GoogleGenAI } from "@google/genai";
import { ContentType, ToneType, GenerationResult } from "../types";

export const generateContent = async (
  topic: string,
  contentType: ContentType,
  tone: ToneType
): Promise<GenerationResult> => {
  // Initialize client with process.env.API_KEY directly as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a high-quality ${contentType} about the following topic: "${topic}". 
              The tone should be ${tone}. 
              Include SEO-friendly subheadings and clear structure.`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  return {
    // Accessing text as a property
    text: response.text || "Failed to generate content.",
    // Extracting and flattening web sources from grounding chunks
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web).filter(Boolean),
  };
};

export const generateSEOTitles = async (keywords: string): Promise<GenerationResult> => {
  // Initialize client with process.env.API_KEY directly as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 5 highly compelling, SEO-optimized blog post titles for these keywords: "${keywords}". 
              Ensure they are catchy and use current SEO best practices.`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  return {
    // Accessing text as a property
    text: response.text || "Failed to generate titles.",
    // Extracting and flattening web sources from grounding chunks
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => chunk.web).filter(Boolean),
  };
};
