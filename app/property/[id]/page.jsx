"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Heart, MapPin, Bed, Bath, Square, ChevronLeft, Share2, Phone, Mail, ChevronRight } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function PropertyDetailsPage({ params }) {
  const [isSaved, setIsSaved] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProperties() {
      try {
        console.log("  Fetching properties from API...")
        const response = await fetch("/api/properties")

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        console.log("  Properties fetched successfully:", data.length)
        setProperties(data)
      } catch (error) {
        console.error("  Failed to fetch properties:", error)
        setProperties([])
      } finally {
        setLoading(false)
      }
    }
    fetchProperties()
  }, [])

  const property = properties.find((p) => p.id === Number(params.id)) || {
    id: params.id,
    title: "Luxury Modern Villa",
    location: "Bandra West, Mumbai",
    price: "₹7,20,00,000",
    beds: 4,
    baths: 3,
    size: 3200,
    rating: 4.9,
    images: ["/modern-luxury-villa-exterior-with-pool.jpg", "/luxury-interior.jpg", "/master-bedroom.jpg"],
    description:
      "Experience luxury living in this stunning modern villa. Located in the heart of Bandra West, this property features state-of-the-art amenities, premium finishes, and breathtaking views.",
    amenities: [
      "Swimming Pool",
      "Smart Home System",
      "Home Theater",
      "Chef's Kitchen",
      "Wine Cellar",
      "Gym",
      "Sauna",
      "Guest House",
    ],
    yearBuilt: 2022,
    hoaFees: "₹38,000/month",
    propertyTax: "₹7,20,000/year",
    agent: {
      name: "Priya Sharma",
      phone: "+91 98765 43210",
      email: "priya@sheltersquare.com",
      image: "/agent-profile.jpg",
    },
  }

  const relatedProperties = properties.filter((p) => p.id !== Number(params.id)).slice(0, 3)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-800">
        <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-sm border-b dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">SS</span>
              </div>
              <h1 className="text-2xl font-bold text-amber-900 dark:text-amber-400">Shelter Square</h1>
            </Link>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link
                href="/"
                className="flex items-center gap-2 text-gray-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium"
              >
                <ChevronLeft size={20} />
                Back
              </Link>
            </div>
          </div>
        </nav>
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-xl"></div>
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded"></div>
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-sm border-b dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SS</span>
            </div>
            <h1 className="text-2xl font-bold text-amber-900 dark:text-amber-400">Shelter Square</h1>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 font-medium"
            >
              <ChevronLeft size={20} />
              Back
            </Link>
          </div>
        </div>
      </nav>

      {/* Image Gallery */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2 relative rounded-xl overflow-hidden bg-gray-100 dark:bg-slate-800 h-96 lg:h-full">
            <img
              src={property.images[activeImage] || "/placeholder.svg"}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => setActiveImage(activeImage === property.images.length - 1 ? 0 : activeImage + 1)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white dark:bg-slate-800 rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition"
            >
              <ChevronRight size={24} className="text-gray-900 dark:text-white" />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {property.images.map((image, index) => (
              <div
                key={index}
                onClick={() => setActiveImage(index)}
                className={`h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition ${
                  activeImage === index ? "border-amber-600 dark:border-amber-500" : "border-transparent"
                }`}
              >
                <img
                  src={image || "/placeholder.svg"}
                  alt={`View ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Property Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">{property.title}</h1>
            <div className="flex items-center gap-2 text-gray-600 dark:text-slate-400 mb-2">
              <MapPin size={20} />
              <span className="text-lg">{property.location}</span>
            </div>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <span className="text-3xl font-bold">{property.price}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setIsSaved(!isSaved)}
              className="p-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg hover:border-amber-600 dark:hover:border-amber-500 transition"
            >
              <Heart
                size={24}
                className={isSaved ? "fill-red-500 text-red-500" : "text-gray-400 dark:text-slate-500"}
              />
            </button>
            <button className="p-3 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg hover:border-amber-600 dark:hover:border-amber-500 transition">
              <Share2 size={24} className="text-gray-700 dark:text-slate-300" />
            </button>
          </div>
        </div>

        {/* Key Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border dark:border-slate-700">
          <div>
            <p className="text-gray-600 dark:text-slate-400 text-sm font-medium mb-1">Bedrooms</p>
            <div className="flex items-center gap-2">
              <Bed size={20} className="text-amber-600 dark:text-amber-400" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{property.beds}</p>
            </div>
          </div>
          <div>
            <p className="text-gray-600 dark:text-slate-400 text-sm font-medium mb-1">Bathrooms</p>
            <div className="flex items-center gap-2">
              <Bath size={20} className="text-amber-600 dark:text-amber-400" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{property.baths}</p>
            </div>
          </div>
          <div>
            <p className="text-gray-600 dark:text-slate-400 text-sm font-medium mb-1">Square Feet</p>
            <div className="flex items-center gap-2">
              <Square size={20} className="text-amber-600 dark:text-amber-400" />
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{property.size.toLocaleString()}</p>
            </div>
          </div>
          <div>
            <p className="text-gray-600 dark:text-slate-400 text-sm font-medium mb-1">Year Built</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{property.yearBuilt}</p>
          </div>
        </div>

        {/* Description */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">About This Property</h2>
            <p className="text-gray-700 dark:text-slate-300 text-lg leading-relaxed mb-8">{property.description}</p>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Amenities</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {property.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-800 rounded-lg border dark:border-slate-700"
                >
                  <div className="w-2 h-2 bg-amber-600 dark:bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-slate-300 font-medium">{amenity}</span>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Property Details</h3>
            <div className="space-y-3 p-6 bg-gray-50 dark:bg-slate-800 rounded-xl border dark:border-slate-700">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-slate-400">HOA Fees:</span>
                <span className="text-gray-900 dark:text-white font-semibold">{property.hoaFees}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-slate-400">Property Tax:</span>
                <span className="text-gray-900 dark:text-white font-semibold">{property.propertyTax}</span>
              </div>
            </div>
          </div>

          {/* Agent Card */}
          <div>
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 sticky top-24 border dark:border-slate-700">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">List Agent</h3>
              <div className="text-center mb-6">
                <img
                  src={property.agent.image || "/placeholder.svg"}
                  alt={property.agent.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h4 className="text-xl font-bold text-gray-900 dark:text-white">{property.agent.name}</h4>
              </div>

              <button className="w-full py-3 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 transition flex items-center justify-center gap-2 mb-3">
                <Phone size={20} />
                Call Agent
              </button>

              <button className="w-full py-3 bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition flex items-center justify-center gap-2">
                <Mail size={20} />
                Email Agent
              </button>

              <p className="text-gray-600 dark:text-slate-400 text-sm mt-6 text-center">
                Questions? Our agents are available 24/7 to help you find your perfect home.
              </p>
            </div>
          </div>
        </div>

        {/* Related Properties */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Similar Properties</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProperties.map((prop) => (
              <Link key={prop.id} href={`/property/${prop.id}`}>
                <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer group border dark:border-slate-700">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={prop.image || "/placeholder.svg"}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{prop.title}</h4>
                    <p className="text-gray-600 dark:text-slate-400 text-sm mb-3 flex items-center gap-1">
                      <MapPin size={16} />
                      {prop.location}
                    </p>
                    <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{prop.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <section className="bg-amber-600 dark:bg-amber-700 text-white py-12 rounded-xl mb-12">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-3">Interested in This Property?</h3>
            <p className="text-amber-100 dark:text-amber-200 mb-6">
              Schedule a tour today and see this amazing home in person
            </p>
            <button className="px-10 py-3 bg-white text-amber-600 font-bold rounded-lg hover:bg-amber-50 transition">
              Schedule a Tour
            </button>
          </div>
        </section>
      </section>
    </div>
  )
}
