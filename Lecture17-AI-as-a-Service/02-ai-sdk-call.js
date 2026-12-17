// 02-ai-sdk-call.js
// The same AI request, but with the official SDK (@google/genai) instead of raw fetch().
// Setup (once): npm install

// Put GEMINI_API_KEY (and optionally AI_MODEL) in ".env" and run:
//     node --env-file=.env 02-ai-sdk-call.js

const { GoogleGenAI } = require("@google/genai");

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.AI_MODEL || "gemini-3.1-flash-lite";
const prompt = "Explain what an API is in two simple sentences.";

async function main() {
  if (!apiKey) {
    console.log("PRACTICE MODE: No API key found. SDK call is not executed.");
    console.log("SDK setup:", "new GoogleGenAI({ apiKey: '<hidden>' })");
    console.log("SDK call:", `ai.models.generateContent({ model: '${model}', contents: '<prompt>' })`);
    console.log("Example reply: An API is a set of rules that lets applications communicate.");
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({ model, contents: prompt });
    console.log("AI says:", response.text);
  } catch (error) {
    // The SDK turns HTTP errors into exceptions (error.status, error.message)
    console.log("AI request failed:", error.status || "", error.message);
  }
}

main();