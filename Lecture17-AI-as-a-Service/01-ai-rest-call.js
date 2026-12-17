// 01-ai-rest-call.js
// Call an AI service (Google Gemini) with a plain REST request - just fetch(), no SDK.
//
// Get a free API key from Google AI Studio, put it in a ".env" file:
//     GEMINI_API_KEY=your-key-here
// and run: node --env-file=.env 01-ai-rest-call.js
//
// NEVER write the API key inside the code. Model names change over time:
// if you get a "model not found" error, check the current model name in the Gemini API docs
// and set it in .env as  AI_MODEL=model-name

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.AI_MODEL || "gemini-3.5-flash-lite";

const prompt = "AI kya hai 2 line m explain krdo roman urdu mein.";

// Every AI service works the same way: POST a JSON body to a URL, with the key in a header.
const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
const body = {
  contents: [{ parts: [{ text: prompt }] }],
};

async function main() {
  if (!apiKey) {
    console.log("PRACTICE MODE: No API key found. Nothing is sent to the internet.");
    console.log("POST", url);
    console.log("Headers:", { "Content-Type": "application/json", "x-goog-api-key": "<hidden>" });
    console.log("Body:", JSON.stringify(body));
    console.log("Example reply: An API is a set of rules that lets applications communicate.");
    return;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      // 400 = bad request, 401/403 = key problem, 404 = wrong model name, 429 = too many requests
      console.log(`API error ${response.status}:`, data.error?.message || "unknown error");
      return;
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    console.log("AI says:", text || "(empty reply)");
  } catch (error) {
    console.log("Network error:", error.message);
  }
}

main();