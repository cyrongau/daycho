import { ai, DEFAULT_MODEL } from './geminiClient';
import { Type } from "@google/genai";

export const LessonPlannerAgent = {
    /**
     * Generates a structured lesson plan.
     */
    async generateLessonPlan(topic: string, studentLevel: string, durationMinutes: number) {
        try {
            const response = await ai.models.generateContent({
                model: DEFAULT_MODEL,
                config: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            objectives: { type: Type.ARRAY, items: { type: Type.STRING } },
                            materials: { type: Type.ARRAY, items: { type: Type.STRING } },
                            activities: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        time: { type: Type.STRING },
                                        activity: { type: Type.STRING },
                                        notes: { type: Type.STRING }
                                    }
                                }
                            },
                            homework: { type: Type.STRING }
                        },
                        required: ["title", "objectives", "activities"]
                    }
                },
                contents: `Create a ${durationMinutes}-minute lesson plan for a ${studentLevel} student about "${topic}".
        Include clear learning objectives, required materials, a breakdown of activities with timing, and a fun homework assignment.
        Output strictly in JSON.`
            });
            return JSON.parse(response.text || '{}');
        } catch (e) {
            console.error("Lesson Plan Gen Error", e);
            return {
                title: "Error Generating Plan",
                objectives: ["Try again"],
                materials: [],
                activities: [],
                homework: ""
            };
        }
    }
};
