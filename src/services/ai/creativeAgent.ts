import { ai, DEFAULT_MODEL } from './geminiClient';
import { Type } from "@google/genai";

export const CreativeAgent = {
    /**
     * Generates a story based on topic and age.
     */
    async generateStory(topic: string, ageTier: string) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                contents: `Write a short, highly engaging 150-word story for a child in ${ageTier} about ${topic}. Use exciting language and simple sentence structures.`,
            });
            return response.text;
        } catch (error) {
            return "Once upon a time, there was a glitch in the story machine... but imagination fixed it!";
        }
    },

    /**
     * Generates a description for an image (Coloring Page prompty).
     * Since we don't have direct Image Gen API access confirmed, we return a prompt 
     * that *could* be sent to an image generator, or a placeholder URL.
     */
    async getColoringPagePrompt(topic: string) {
        const response = await ai.models.generateContent({
            model: DEFAULT_MODEL,
            contents: `Create a detailed prompt for an AI image generator to create a black and white simple outline coloring page about: "${topic}".`,
        });
        return response.text;
    },

    /**
     * Generates a music trivia fact.
     */
    async getMusicTrivia() {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                contents: `Tell a child a fun, short fact (under 30 words) about an instrument, a sound, or how music works.`,
            });
            return response.text;
        } catch (e) {
            return "Did you know? Flutes are one of the oldest instruments in the world!";
        }
    }
};
