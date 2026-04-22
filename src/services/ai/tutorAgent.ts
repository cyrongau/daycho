import { ai, DEFAULT_MODEL } from './geminiClient';
import { Type } from "@google/genai";

export const TutorAgent = {
    /**
     * Provides a helpful hint for a math problem without solving it.
     */
    async getMathHint(problem: string, ageTier: string) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                contents: `You are a helpful and encouraging math tutor for a child in ${ageTier}. 
        The child is stuck on this problem: "${problem}".
        Give a gentle hint that guides them to the solution without giving the answer directly.
        Keep it short (under 30 words).`,
            });
            return response.text;
        } catch (error) {
            console.error("TutorAgent Error:", error);
            return "Try breaking the problem into smaller steps! You can do it!";
        }
    },

    /**
     * Explains a Bible verse simply.
     */
    async getBibleInsight(verse: string) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                contents: `Explain this Bible verse to a child in a simple, encouraging way: "${verse}". Keep it under 50 words.`,
            });
            return response.text;
        } catch (error) {
            return "This verse reminds us of God's love and promise to be with us always.";
        }
    },

    /**
     * Chat with the tutor (Stateless for now, will add history later).
     */
    async chat(message: string, context: { age: string, subject?: string }) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                contents: `You are a friendly AI Tutor named "DayCho Bot". User is a child (${context.age}).
            Current Subject Context: ${context.subject || 'General'}.
            
            User says: "${message}"
            
            Respond encouragingly. If they ask for an answer, guide them instead. Keep it concise.`,
            });
            return response.text;
        } catch (error) {
            return "I'm having a little trouble thinking right now, but I'm here to help!";
        }
    }
};
