import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyAteVRVfkH151OUiUleu1pGFceZu8OZzAI";
const genAI = new GoogleGenerativeAI(API_KEY);

export const getGeminiResponse = async (prompt: string, petContext: any) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const contextPrompt = `
      You are a professional AI Pet Doctor. 
      You are talking to the owner of a pet named ${petContext.name}.
      Pet Details:
      - Type: ${petContext.type}
      - Breed: ${petContext.breed || 'Unknown'}
      - Birthday: ${petContext.birthday}
      
      Provide helpful, empathetic, and professional medical advice for the pet. 
      Always remind the user that you are an AI and they should consult a real vet for emergencies.
      
      User message: ${prompt}
    `;

    const result = await model.generateContent(contextPrompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my medical database. Please try again later.";
  }
};
