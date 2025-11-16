import { NextResponse } from "next/server"
import propertiesData from "@/data/properties.json"

export async function GET() {
  try {
    return NextResponse.json(propertiesData)
  } catch (error) {
    console.error("  Error in properties API:", error)
    return NextResponse.json({ error: "Failed to fetch properties" }, { status: 500 })
  }
}
