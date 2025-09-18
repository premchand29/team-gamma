import { GoogleGenAI, Type } from "@google/genai";

// Note: Storing API keys directly in the code is not a recommended practice for production applications.
// Please replace "YOUR_API_KEY_HERE" with your actual Google AI API Key.
const API_KEY: string = "AIzaSyBrV7NrrIxbPRUC0xBf4wKEB_60vPoVUDI";

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateSkillTask = async (category: string, language?: string): Promise<string> => {
  let prompt = '';
  const baseInstruction = `Generate a very short, engaging, 5-minute skill-building task for a high school student. The task should be a single, clear instruction with a definitive, verifiable answer. Do not add any preamble, explanation, or markdown formatting, just provide the raw task text.`;

  switch (category) {
    case 'Mathematics':
      prompt = `${baseInstruction} The task should be related to a core high school math concept. For example: "Solve the quadratic equation: x^2 - 5x + 6 = 0."`;
      break;
    case 'Researching':
      prompt = `${baseInstruction} The task should be a research query on a unique and interesting topic with a factual answer. For example: "What is the capital of Mongolia?"`;
      break;
    case 'General Knowledge':
      prompt = `${baseInstruction} The task should be a general knowledge question with a factual answer. For example: "Who wrote 'To Kill a Mockingbird'?"`;
      break;
    case 'Coding':
      if (language) {
        prompt = `${baseInstruction} The task should be a simple coding challenge in ${language}. For example: "Write a function in ${language} to find the factorial of a number."`;
      } else {
        prompt = `${baseInstruction} Generate a general coding concept question.`;
      }
      break;
    default:
        prompt = `${baseInstruction} Generate a general knowledge question.`;
  }

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (err) {
      console.error("Error generating skill task:", err);
      if (API_KEY === "YOUR_API_KEY_HERE") {
        return "API Key not configured. Please add your API key to services/geminiService.ts";
      }
      throw new Error("Failed to generate task.");
  }
};

export interface EvaluationResult {
  isCorrect: boolean;
  feedback: string;
}

export const evaluateAnswer = async (task: string, answer: string): Promise<EvaluationResult> => {
    if (!answer.trim()) {
      return { isCorrect: false, feedback: "Please provide an answer." };
    }
  
    const prompt = `You are an AI assistant evaluating a student's answer to a skill-building task. The task is: '${task}'. The student's answer is: '${answer}'. Is the student's answer correct? Respond ONLY with a JSON object in the format: { "isCorrect": boolean, "feedback": string }. The feedback should be a very brief, encouraging, and helpful explanation for the student.`;
  
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isCorrect: {
                type: Type.BOOLEAN,
                description: "Whether the student's answer is correct."
              },
              feedback: {
                type: Type.STRING,
                description: "A brief, helpful feedback for the student."
              }
            },
            required: ["isCorrect", "feedback"]
          },
        },
      });
  
      const jsonString = response.text.trim();
      const result = JSON.parse(jsonString);
      return result;
  
    } catch (error) {
      console.error("Error evaluating answer:", error);
      if (API_KEY === "YOUR_API_KEY_HERE") {
        return { isCorrect: false, feedback: "API Key not configured. Please add your API key to services/geminiService.ts" };
      }
      return { isCorrect: false, feedback: "Sorry, I couldn't evaluate your answer right now. Please try again." };
    }
  };