
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const transcribeAudio = async (base64Audio: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: 'audio/mp3', // Note: User will need to ensure browser sends mp3/wav
                data: base64Audio
              }
            },
            {
              text: "Transcribe this trading journal audio note accurately in Spanish. Focus on trading terms like tickers, entry prices, and emotional state."
            }
          ]
        }
      ],
    });
    return response.text || "No se pudo transcribir el audio.";
  } catch (error) {
    console.error("Transcription error:", error);
    return "Error en la transcripción.";
  }
};

export const analyzeChartImage = async (base64Image: string, rules: string[]): Promise<string> => {
  const ai = getAI();
  const rulesList = rules.join("\n- ");
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: 'image/png',
                data: base64Image
              }
            },
            {
              text: `Analiza esta imagen de trading basándote en las siguientes reglas de mi plan de trading:\n${rulesList}\n\nIndica si se cumplen las reglas y qué patrones observas. Responde en español.`
            }
          ]
        }
      ],
    });
    return response.text || "No se pudo analizar la imagen.";
  } catch (error) {
    console.error("Image analysis error:", error);
    return "Error analizando la imagen.";
  }
};
