
import { GoogleGenAI, Type } from "@google/genai";
import { FormInput, LessonPlan } from "../types";

export const generateLessonPlan = async (input: FormInput): Promise<LessonPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const characters = [
    "faithful Muslim", "independent", "honest", "disciplined", 
    "caring", "hardworking", "resilient", "collaborative", 
    "creative", "communicative"
  ];

  const assessmentTypes = [
    "written", "oral", "performance", "quiz", "product", "essay", "presentation"
  ];

  const targetLang = input.language === 'en' ? 'English' : 'Indonesian';

  const prompt = `
    Create a Short Lesson Plan (RPP) in ${targetLang}.
    
    Input details:
    - Topic: ${input.topic}
    - Subject: ${input.subject}
    - Grade/Level: ${input.grade}
    - Learning Model: ${input.learningModel}
    - Extra Context: ${input.additionalContext}

    STRICT RULES:
    - EVERY sentence in the output lists MUST be MAX 12 WORDS.
    - Exactly 4 Learning Indicators.
    - Exactly 1 Character Assessment from: ${characters.join(", ")}.
    - Exactly 1 Assessment Type from: ${assessmentTypes.join(", ")}.
    - Equipment: List only tools and materials (e.g., "Camera, Tripod, Laptop"), NO functional descriptions.
    - All content must be in ${targetLang}.

    JSON Structure:
    1. title: Title of the lesson plan.
    2. indicators: 4 points (max 12 words each).
    3. learningModel: Name and very short description (max 12 words).
    4. characterAssessment: Exactly ONE character.
    5. assessmentType: Exactly ONE assessment type.
    6. openingActivities: 4 points (max 12 words each).
    7. coreActivities: 8 points (max 12 words each).
    8. closingActivities: 4 points (max 12 words each).
    9. equipment: Array of tools/materials (max 12 words each point).
    10. learningResources: List of resources (max 12 words each).
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          indicators: { type: Type.ARRAY, items: { type: Type.STRING } },
          learningModel: { type: Type.STRING },
          characterAssessment: { type: Type.STRING },
          assessmentType: { type: Type.STRING },
          openingActivities: { type: Type.ARRAY, items: { type: Type.STRING } },
          coreActivities: { type: Type.ARRAY, items: { type: Type.STRING } },
          closingActivities: { type: Type.ARRAY, items: { type: Type.STRING } },
          equipment: { type: Type.ARRAY, items: { type: Type.STRING } },
          learningResources: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: [
          "title", "indicators", "learningModel", "characterAssessment", 
          "assessmentType", "openingActivities", "coreActivities", 
          "closingActivities", "equipment", "learningResources"
        ]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Failed to get response from AI.");
  
  return JSON.parse(text) as LessonPlan;
};
