import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Call Gemini API with structured JSON output
 */
export async function callLLM(systemPrompt, userPrompt, options = {}) {
  const { temperature = 0.4, maxTokens = 2048 } = options;

  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    generationConfig: {
      temperature,
      maxOutputTokens: maxTokens,
      responseMimeType: 'application/json',
    },
  });

  const prompt = `${systemPrompt}\n\n${userPrompt}`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    try {
      return JSON.parse(text);
    } catch {
      // If JSON parsing fails, try to extract JSON from the text
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      // Return as raw text wrapped in expected format
      return {
        headline: 'Analysis complete',
        analysis: text,
        keyInsight: '',
        practicalAction: '',
        confidence: 0.5,
        risks: [],
      };
    }
  } catch (error) {
    console.error('LLM call failed:', error.message);
    throw new Error(`AI analysis failed: ${error.message}`);
  }
}
