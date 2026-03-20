import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const chatSession = ai.chats.create({
  model: "gemini-3-flash-preview",
  config: {
    systemInstruction: "You are a helpful, professional, and creative AI assistant named Gemini Pro. You provide clear, concise, and accurate information. Use markdown for formatting when appropriate.",
  },
});
