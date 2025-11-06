import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const screeningSchema = {
  type: Type.OBJECT,
  properties: {
    matchScore: {
      type: Type.INTEGER,
      description: 'A score from 0 to 100 representing the candidate\'s fit for the role based on the resume and job description.'
    },
    summary: {
      type: Type.STRING,
      description: 'A brief 2-3 sentence summary of the candidate\'s suitability, highlighting key qualifications and potential fit.'
    },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of key strengths and qualifications from the resume that directly match the job description requirements.'
    },
    weaknesses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'A list of potential weaknesses, gaps, or areas where the candidate\'s experience does not fully align with the job description.'
    },
  },
  required: ['matchScore', 'summary', 'strengths', 'weaknesses'],
};

export async function screenResume(resumeText, jobDescription) {
  const model = 'gemini-2.5-pro';

  const prompt = `
    Analyze the following candidate's resume against the provided job description. 
    Your role is to act as an expert technical recruiter. Provide a structured analysis in JSON format.

    Job Description:
    ---
    ${jobDescription}
    ---

    Candidate's Resume Text:
    ---
    ${resumeText}
    ---

    Based on the comparison, provide a JSON object that strictly adheres to the defined schema.
    - matchScore: An integer between 0 and 100.
    - summary: A concise professional summary.
    - strengths: A bulleted list of matching skills and experiences.
    - weaknesses: A bulleted list of missing skills or experiences.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: screeningSchema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const result = JSON.parse(jsonString);
    
    // Basic validation
    if (typeof result.matchScore !== 'number' || !result.summary || !Array.isArray(result.strengths) || !Array.isArray(result.weaknesses)) {
        throw new Error("Invalid JSON structure received from API.");
    }

    return result;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get screening result from Gemini API.");
  }
}