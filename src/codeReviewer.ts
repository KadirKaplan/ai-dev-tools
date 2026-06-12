import OpenAI from "openai";



function getClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

export async function reviewCode(code: string): Promise<string> {
  const response = await getClient().chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: `You are a senior software engineer doing a code review. 
        Analyze the given code and provide feedback on:
        1. Code quality and best practices
        2. Potential bugs or errors
        3. Performance improvements
        4. Security vulnerabilities
        5. Suggestions for improvement
        Be specific and constructive.`,
      },
      {
        role: "user",
        content: `Review this code:\n\n${code}`,
      },
    ],
  });

  return response.choices[0]?.message?.content ?? "";
}