const OPENROUTER_API_URL = "https://openrouter.ai/api/v1"

export async function generateImage(prompt: string): Promise<Buffer | null> {
  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    console.warn("OPENROUTER_API_KEY not set, skipping image generation")
    return null
  }

  const response = await fetch(`${OPENROUTER_API_URL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/dall-e-3",
      messages: [{ role: "user", content: prompt }],
    }),
  })

  if (!response.ok) {
    console.error("Image generation failed:", response.statusText)
    return null
  }

  const data = await response.json()
  const imageUrl = data.choices?.[0]?.message?.content
  if (!imageUrl) return null

  const imageResponse = await fetch(imageUrl)
  return Buffer.from(await imageResponse.arrayBuffer())
}
