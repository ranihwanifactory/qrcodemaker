
import { GoogleGenAI, Type } from "@google/genai";
import { Suggestion } from "../types";

// Always use named parameter for apiKey and assume process.env.API_KEY is available
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartSuggestions = async (input: string): Promise<Suggestion[]> => {
  if (!input || input.trim().length < 2) return [];

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `사용자가 QR 코드를 만들기 위해 입력한 텍스트: "${input}". 
      이 입력을 바탕으로 마케팅적으로 더 효과적이거나 사용자가 좋아할 만한 3가지 변형 문구 또는 최적화된 URL 설명을 제안해줘.
      한국어로 답변해주고, JSON 형식으로 보내줘.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "제안의 짧은 제목" },
              content: { type: Type.STRING, description: "QR 코드에 담길 실제 내용 (URL 또는 문구)" },
              reason: { type: Type.STRING, description: "이 제안을 하는 이유" }
            },
            required: ["title", "content", "reason"]
          }
        }
      }
    });

    // Access the .text property directly from the GenerateContentResponse object
    const jsonStr = response.text?.trim() || "[]";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Suggestion Error:", error);
    return [];
  }
};
