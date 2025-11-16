"use client"

import { useEffect, useState } from "react"
import { useParams } from 'next/navigation'
import { Navbar } from "@/components/navbar"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PropertyDetailPage() {
  const params = useParams()
  const [property, setProperty] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showTourSuccess, setShowTourSuccess] = useState(false)
  const [showAgentDetails, setShowAgentDetails] = useState(false)

  useEffect(() => {
    fetch(`/api/properties/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setProperty(data)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching property:", error)
        setLoading(false)
      })
  }, [params.id])

  const handleScheduleTour = () => {
    setShowTourSuccess(true)
    setTimeout(() => setShowTourSuccess(false), 3000)
  }

  const handleContactAgent = () => {
    setShowAgentDetails(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="text-center py-20">Loading property details...</div>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold mb-4">Property not found</h1>
          <Link href="/properties">
            <Button>Back to Properties</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      {showTourSuccess && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-8 py-4 rounded-lg shadow-lg z-50 animate-in fade-in slide-in-from-top-5">
          <p className="font-semibold">✓ Tour scheduled successfully! We'll contact you shortly.</p>
        </div>
      )}

      {showAgentDetails && property.agent && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setShowAgentDetails(false)}
        >
          <div
            className="bg-card p-8 rounded-xl border border-border max-w-md mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold text-foreground mb-4">Contact Agent</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Agent Name</p>
                <p className="text-lg font-semibold text-foreground">{property.agent.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <a href={`tel:${property.agent.phone}`} className="text-lg text-primary hover:underline">
                  {property.agent.phone}
                </a>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <a href={`mailto:${property.agent.email}`} className="text-lg text-primary hover:underline">
                  {property.agent.email}
                </a>
              </div>
            </div>
            <Button onClick={() => setShowAgentDetails(false)} className="w-full mt-6">
              Close
            </Button>
          </div>
        </div>
      )}

      <section className="px-[5%] py-12 max-w-7xl mx-auto">
        <Link href="/properties">
          <Button variant="outline" className="mb-6 bg-transparent">
            ← Back to Properties
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <img
              src={property.image || "/placeholder.svg"}
              alt={property.title}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          <div>
            <h1 className="text-4xl font-bold text-foreground mb-4">{property.title}</h1>
            <p className="text-xl text-muted-foreground mb-6">📍 {property.address}</p>
            <p className="text-muted-foreground mb-8 leading-relaxed">{property.description}</p>

            <div className="grid grid-cols-3 gap-6 mb-8 p-6 bg-muted rounded-xl">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{property.beds}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Bedrooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{property.baths}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Bathrooms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{property.sqft}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wide">Area</div>
              </div>
            </div>

            <div className="text-4xl font-bold text-primary mb-8">{property.price}</div>

            <div className="flex flex-col gap-4">
              <Button size="lg" className="w-full" onClick={handleScheduleTour}>
                Schedule Tour
              </Button>
              <Button size="lg" variant="outline" className="w-full bg-transparent" onClick={handleContactAgent}>
                Contact Agent
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-card border-t border-border text-foreground px-[5%] py-12 mt-20">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Shelter Square. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
