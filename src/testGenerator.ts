import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function generateTestScenario(description: string): Promise<string> {
    const response = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
            {
                role: "system",
                content: `You are an expert QA engineer. Generate Playwright test code in TypeScript. 
        Return only the code, no explanation.`,
            },
            {
                role: "user",
                content: `Write a Playwright test for: ${description}`,
            },
        ],
    });

    return response.choices[0]?.message?.content ?? "";

}