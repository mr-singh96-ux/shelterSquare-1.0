export async function POST(request) {
  try {
    const { message } = await request.json()

    if (!message) {
      return Response.json({ error: "Missing message" }, { status: 400 })
    }

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return Response.json({
        response: generateFallbackResponse(message),
        fallback: true,
      })
    }

    const temperature = Number.parseFloat(process.env.CHATBOT_TEMPERATURE || "0.7")
    const maxTokens = Number.parseInt(process.env.CHATBOT_MAX_TOKENS || "10240")

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are a helpful real estate assistant for ${process.env.NEXT_PUBLIC_APP_NAME} property marketplace. You help customers find properties, understand prices, schedule tours, submit offers, and contact vendors. Be professional, concise, and helpful. User message: ${message}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: temperature,
            maxOutputTokens: maxTokens,
          },
        }),
      },
    )

    if (!response.ok) {
      console.error("Gemini API Error:", await response.text())
      return Response.json({
        response: generateFallbackResponse(message),
        fallback: true,
      })
    }

    const data = await response.json()

    if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
      return Response.json({
        response: generateFallbackResponse(message),
        fallback: true,
      })
    }

    const aiResponse = data.candidates[0].content.parts[0].text

    return Response.json({ response: aiResponse })
  } catch (error) {
    console.error("  Chat API Error:", error)
    return Response.json({
      response: generateFallbackResponse("general"),
      fallback: true,
    })
  }
}

function generateFallbackResponse(message) {
  const lowerMessage = message.toLowerCase()

  const responses = {
    price: "Our properties range from ₹7,00,00,000 to ₹26,00,00,000. Use our search filters to find homes within your budget!",
    tour: "You can schedule virtual tours directly from property listings. Click on any property to book a tour with our agents.",
    offer: "To make an offer, log in to your dashboard and click the 'Make Offer' button on your desired property.",
    contact: "You can reach our team at support@sheltersquare.com or call +91 933333 933333. We're here to help!",
    bedrooms: "We have properties with 1-5+ bedrooms. Use our advanced filters to find exactly what you need.",
    location: "We have properties across multiple neighborhoods. Search by city or zip code to explore different areas.",
    general: "Welcome to Shelter Square! I'm here to help you find your perfect home. You can ask me about properties, pricing, tours, offers, or anything else real estate related.",
  }

  if (lowerMessage.includes("price") || lowerMessage.includes("cost")) return responses.price
  if (lowerMessage.includes("tour")) return responses.tour
  if (lowerMessage.includes("offer")) return responses.offer
  if (lowerMessage.includes("contact") || lowerMessage.includes("help")) return responses.contact
  if (lowerMessage.includes("bedroom") || lowerMessage.includes("bed")) return responses.bedrooms
  if (lowerMessage.includes("location") || lowerMessage.includes("where")) return responses.location

  return responses.general
}
