const { GoogleGenerativeAI } = require('@google/generative-ai');

async function test() {
  const GEMINI_API_KEY = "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";
  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const geminiModelInstance = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const promptResult = await geminiModelInstance.generateContent("Two vehicles collided at an intersection. Explain briefly.");
    console.log("SUCCESS:", promptResult.response.text());
  } catch (err) {
    console.error("ERROR:", err);
  }
}
test();
