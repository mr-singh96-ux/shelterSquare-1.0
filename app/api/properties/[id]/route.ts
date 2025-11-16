import { NextResponse } from "next/server"
import propertiesData from "@/data/properties.json"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const id = Number.parseInt(params.id)
  const property = propertiesData.properties.find((p) => p.id === id)

  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 })
  }

  return NextResponse.json(property)
}
