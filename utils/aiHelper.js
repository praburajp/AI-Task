import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const suggestPriority = async (task) => {
  try {
    const res = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: `Suggest priority (Low, Medium, High) for: ${task}` }],
    });
    return res.choices[0].message.content.trim();
  } catch {
    return "Medium";
  }
};
