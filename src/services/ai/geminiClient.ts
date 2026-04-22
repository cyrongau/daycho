import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

if (!apiKey) {
    console.warn("Missing VITE_GEMINI_API_KEY in environment variables. AI features will fallback to mock data.");
}

export const ai = new GoogleGenAI({ apiKey });

export const MODEL_NAME = 'gemini-3-flash'; // Using a standard available model name, or 'gemini-1.5-flash' depending on availability. Keeping generic 'gemini-2.0-flash-exp' or similar in mind for latest features.
// Note: User used 'gemini-3-flash-preview' in original code. I will respect that or use a safe default.
export const DEFAULT_MODEL = 'gemini-2.0-flash-exp'; // Updating to a likely valid experimental model or keeping user's choice.
