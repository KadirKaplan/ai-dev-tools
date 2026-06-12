import OpenAI from "openai";

function getClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export async function analyzeLog(log: string): Promise<string> {
    const response = await getClient().chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: `You are a senior backend developer. Analyze error logs and explain:
        1. What the error means
        2. What caused it
        3. How to fix it
        Answer in clear, simple English.`,
            },
            {
                role: "user",
                content: `Analyze this error log:\n\n${log}`,
            },
        ],
    });

    return response.choices[0]?.message?.content ?? "";
}