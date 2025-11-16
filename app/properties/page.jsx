"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function PropertiesPage() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched properties data:", data)
        setProperties(data.properties || data || [])
        setLoading(false)
      })
      .catch((error) => {
        console.error(" Error fetching properties:", error)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      <section className="px-[5%] py-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">All Properties</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse our complete collection of premium properties across India
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">Loading properties...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties && properties.length > 0 ? (
              properties.map((property) => (
                <div
                  key={property.id}
                  className="bg-card text-card-foreground rounded-xl overflow-hidden border border-border hover:shadow-xl transition transform hover:-translate-y-2"
                >
                  <img
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">{property.title}</h3>
                    <p className="text-muted-foreground mb-4">📍 {property.address}</p>
                    <div className="flex justify-between gap-4 mb-4 pb-4 border-b border-border">
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">{property.beds}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide">Beds</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">{property.baths}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide">Baths</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-primary">{property.sqft}</div>
                        <div className="text-xs text-muted-foreground uppercase tracking-wide">Size</div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-primary mb-4">{property.price}</div>
                    <Link href={`/properties/${property.id}`}>
                      <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition">
                        View Details
                      </button>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                No properties available at the moment
              </div>
            )}
          </div>
        )}
      </section>

      <footer className="bg-card border-t border-border text-foreground px-[5%] py-12">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Shelter Square. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
