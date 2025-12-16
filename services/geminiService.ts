import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Sends a base64 encoded image to Gemini to extract the license plate number.
 * @param base64Data - The base64 string of the image (without the data URL prefix).
 * @param mimeType - The mime type of the image (e.g., 'image/jpeg').
 * @returns The extracted license plate number or null if not found.
 */
export const identifyLicensePlate = async (base64Data: string, mimeType: string): Promise<string | null> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
            { inlineData: { data: base64Data, mimeType } },
            { text: "Analyze this image and extract the vehicle license plate number. Return ONLY the alphanumeric characters of the license plate string. Remove any spaces, dashes, or special characters. If no license plate is clearly visible, return 'NOT_FOUND'." }
        ]
      }
    });

    const text = response.text?.trim().toUpperCase();
    
    if (!text || text === 'NOT_FOUND') {
      return null;
    }

    // Clean up response just in case the model adds extra text
    // We only want uppercase letters and numbers
    const cleaned = text.replace(/[^A-Z0-9]/g, '');
    
    return cleaned.length > 0 ? cleaned : null;

  } catch (error) {
    console.error("Gemini analysis failed", error);
    return null;
  }
}