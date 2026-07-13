import OpenAI from 'openai'

if (!process.env.OPENAI_API_KEY) {
  console.warn('OPENAI_API_KEY is not set in environment variables. AI features will fail.')
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function analyzeImage(imageBase64: string, prompt: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            { type: 'text', text: prompt },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`,
              },
            },
          ],
        },
      ],
      max_tokens: 2000,
      temperature: 0.7,
    })

    return response.choices[0]?.message?.content || null
  } catch (error) {
    console.error('OpenAI image analysis error:', error)
    throw new Error('Failed to analyze image with AI')
  }
}

export async function generateText(prompt: string, systemPrompt?: string) {
  try {
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = []

    if (systemPrompt) {
      messages.push({ role: 'system', content: systemPrompt })
    }

    messages.push({ role: 'user', content: prompt })

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages,
      max_tokens: 2000,
      temperature: 0.7,
    })

    return response.choices[0]?.message?.content || null
  } catch (error) {
    console.error('OpenAI text generation error:', error)
    throw new Error('Failed to generate text with AI')
  }
}

export async function chat(messages: OpenAI.Chat.ChatCompletionMessageParam[]) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages,
      max_tokens: 1500,
      temperature: 0.8,
    })

    return response.choices[0]?.message?.content || null
  } catch (error) {
    console.error('OpenAI chat error:', error)
    throw new Error('Failed to chat with AI')
  }
}
