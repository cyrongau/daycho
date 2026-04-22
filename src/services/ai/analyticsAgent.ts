import { ai, DEFAULT_MODEL } from './geminiClient';
import { Type } from "@google/genai";

export const AnalyticsAgent = {
    /**
     * Generates a vocabulary word.
     */
    async getVocabularyWord(category: string) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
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
    },

    /**
     * Generates a life skills puzzle.
     */
    async getLifeSkillsPuzzle(ageTier: string) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            scenario: { type: Type.STRING },
                            options: { type: Type.ARRAY, items: { type: Type.STRING } },
                            correctIndex: { type: Type.INTEGER },
                            explanation: { type: Type.STRING }
                        },
                        required: ["scenario", "options", "correctIndex", "explanation"]
                    }
                },
                contents: `Generate a life skills puzzle for a child in ${ageTier}. Realistic scenario.`,
            });
            return JSON.parse(response.text || '{}');
        } catch (e) {
            return {
                scenario: "You find a lost toy.",
                options: ["Keep it", "Leave it", "Find owner"],
                correctIndex: 2,
                explanation: "Helping is kind!"
            };
        }
    },

    /**
   * Content Moderation
   */
    async moderateText(text: string) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: { safe: { type: Type.BOOLEAN } }
                    }
                },
                contents: `Is this text safe for a child? "${text}" (Yes/No JSON)`
            });
            return JSON.parse(response.text || '{"safe":true}');
        } catch (e) {
            return { safe: true };
        }
    },

    /**
     * Generates a weekly report summary for parents.
     */
    async generateWeeklyReport(childName: string, logs: any[], tasks: any[]) {
        try {
            const context = `
            Child Name: ${childName}
            Activity Logs: ${JSON.stringify(logs.slice(0, 20))}
            Task Status: ${JSON.stringify(tasks)}
        `;

            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                contents: `Analyze this student's data and write a short, encouraging weekly report for the parent.
            Include:
            1. Highlight of the week (best achievement).
            2. Area for focus (based on incomplete tasks or lack of activity).
            3. A "Conversation Starter" question for the parent to ask the child.
            Data: ${context}`
            });
            return response.text;
        } catch (e) {
            return "Great progress this week! Your child has been active in learning. Ask them about their favorite activity!";
        }
    }
};
