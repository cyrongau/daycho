
import { GoogleGenAI, Type } from "@google/genai";

// Initialize the Google GenAI SDK with the API key from environment variables.
// Initialize the Google GenAI SDK with the API key from environment variables.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY || "";
if (!apiKey) console.warn("Missing VITE_GEMINI_API_KEY");
const ai = new GoogleGenAI({ apiKey });

export const getBibleInsight = async (verse: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Explain this Bible verse to a child in a simple, encouraging way: "${verse}". Keep it under 50 words.`,
  });
  return response.text;
};

export const getMathHint = async (problem: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Give a helpful, encouraging hint for this math problem without giving away the answer: "${problem}". Keep it very simple.`,
  });
  return response.text;
};

export const generateStory = async (topic: string, ageTier: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Write a short, highly engaging 150-word story for a child in ${ageTier} (age range appropriate) about ${topic}. Use exciting language and simple sentence structures.`,
  });
  return response.text;
};

export const getVocabularyWord = async (category: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            definition: { type: Type.STRING },
            example: { type: Type.STRING }
          },
          required: ["word", "definition", "example"]
        }
      },
      contents: `Give me a fun, slightly challenging vocabulary word for a child in the category of "${category}".`,
    });
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return { word: "Adventure", definition: "An exciting or unusual experience.", example: "Going to the park was a big adventure!" };
  }
};

export const getMusicTrivia = async () => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Tell a child a fun, short fact (under 30 words) about an instrument, a sound, or how music works.`,
  });
  return response.text;
};

export const getLifeSkillsPuzzle = async (ageTier: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            scenario: { type: Type.STRING, description: "A daily life problem or social situation." },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Three possible actions the child could take."
            },
            correctIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING, description: "Why the correct choice is the best one." }
          },
          required: ["scenario", "options", "correctIndex", "explanation"]
        }
      },
      contents: `Generate a life skills or social-emotional puzzle for a child in ${ageTier}. The scenario should be realistic (e.g., losing a toy, seeing someone sad, choosing a healthy snack).`,
    });
    return JSON.parse(response.text || '{}');
  } catch (e) {
    return {
      scenario: "You find a toy in the park that doesn't belong to you. What should you do?",
      options: ["Take it home", "Leave it there", "Give it to a grown-up to help find the owner"],
      correctIndex: 2,
      explanation: "Helping things find their way back to their owners is very kind!"
    };
  }
};

export const moderateText = async (text: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          safe: { type: Type.BOOLEAN },
          reason: { type: Type.STRING }
        },
        required: ["safe"]
      }
    },
    contents: `Analyze if this text is appropriate for a child-safe educational app: "${text}".`,
  });
  return JSON.parse(response.text || '{"safe":true}');
};
