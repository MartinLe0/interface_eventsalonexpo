import { GoogleGenAI } from "@google/genai";
import { EventConfig } from "../types";

// Helper to get the AI instance
const getAI = () => {
  const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is set safely
  return new GoogleGenAI({ apiKey });
};

export const askEventAssistant = async (question: string, config: EventConfig): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Le service d'assistance est actuellement indisponible (Clé API manquante).";
  }

  try {
    const ai = getAI();
    
    // Construct a context-aware system instruction
    const context = `
      Tu es l'assistant virtuel de la borne d'accueil pour l'événement "${config.eventName}".
      
      Informations sur l'événement :
      - Date : ${config.eventDate}
      - Lieu : ${config.eventLocation}
      - Programme : ${JSON.stringify(config.programItems)}
      - Infos pratiques : ${config.infoContent}
      
      Règles :
      1. Réponds de manière courte, polie et serviable.
      2. Si la réponse n'est pas dans les informations fournies, indique gentiment que tu ne sais pas et conseille de voir l'accueil.
      3. Ne parle que de l'événement. Refuse poliment les sujets hors-sujet.
      4. Format texte simple, pas de markdown complexe.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: question,
      config: {
        systemInstruction: context,
      },
    });

    return response.text || "Je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Une erreur est survenue lors de la communication avec l'assistant.";
  }
};
