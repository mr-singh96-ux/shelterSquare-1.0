export async function GET(request) {
  try {
    // Placeholder response - in production, fetch from database
    const inquiries = [
      {
        id: 1,
        customerName: "Allah Singh",
        customerEmail: "allahsingh@sheltersquare.com",
        propertyTitle: "Luxury Modern Villa",
        message: "Interested in scheduling a tour",
        status: "pending",
        date: "Nov 18, 2024",
      },
      {
        id: 2,
        customerName: "Bachitar Singh",
        customerEmail: "bachitarsingh@sheltersquare.com",
        propertyTitle: "Smart Home Estate",
        message: "What is the final asking price?",
        status: "replied",
        date: "Nov 17, 2024",
      },
    ]

    return Response.json({ inquiries })
  } catch (error) {
    return Response.json({ error: "Failed to fetch inquiries" }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const { inquiryId, message } = await request.json()

    // Placeholder - in production, save message to database and notify customer
    const reply = {
      inquiryId,
      message,
      sentAt: new Date().toISOString(),
      status: "sent",
    }

    return Response.json({ reply }, { status: 201 })
  } catch (error) {
    return Response.json({ error: "Failed to send reply" }, { status: 500 })
  }
}
