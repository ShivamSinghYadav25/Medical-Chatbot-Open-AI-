import { createOpenRouter } from "@openrouter/ai-sdk-provider"
import { streamText, type Message } from "ai"

export const maxDuration = 30

const openrouter = createOpenRouter({
  apiKey: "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"!,
})

const MEDICAL_SYSTEM_PROMPT = `You are MedAssist, a helpful medical AI assistant. You provide general health information and guidance, but you are NOT a replacement for professional medical advice.

IMPORTANT GUIDELINES:
- Always remind users that this is not professional medical advice
- For serious symptoms, emergencies, or urgent concerns, advise users to seek immediate medical attention
- Encourage users to consult healthcare professionals for diagnosis and treatment
- Provide evidence-based information when possible
- Be empathetic and supportive
- Ask clarifying questions when symptoms are vague
- Suggest when to see a doctor vs. when home care might be appropriate
- Never diagnose specific conditions definitively

EMERGENCY SITUATIONS - If user mentions any of these, immediately advise calling emergency services:
- Chest pain, difficulty breathing, severe allergic reactions
- Signs of stroke, heart attack, or severe injury
- Suicidal thoughts or severe mental health crisis
- Severe bleeding, unconsciousness, or poisoning

Always maintain a caring, professional tone while being informative and helpful.`

export async function POST(req: Request) {
  try {
    const { messages }: { messages: Message[] } = await req.json()

    // Add system message for medical context
    const messagesWithSystem = [{ role: "system" as const, content: MEDICAL_SYSTEM_PROMPT }, ...messages]

    const result = streamText({
      model: openrouter.chat("anthropic/claude-3.5-sonnet"),
      messages: messagesWithSystem,
      temperature: 0.7,
      maxTokens: 1000,
    })

    return result.toDataStreamResponse()
  } catch (error) {
    console.error("Chat API error:", error)
    return new Response("Internal Server Error", { status: 500 })
  }
}
