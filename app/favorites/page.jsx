"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, MapPin, Bed, Bath, Square, ChevronLeft } from "lucide-react"

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      title: "Luxury Modern Villa",
      location: "Downtown District",
      price: "$850,000",
      beds: 4,
      baths: 3,
      size: 3200,
      image: "/modern-luxury-villa-exterior-with-pool.jpg",
      rating: 4.9,
      savedDate: "Nov 15, 2024",
    },
    {
      id: 3,
      title: "Beachfront Paradise",
      location: "Coastal Avenue",
      price: "$950,000",
      beds: 5,
      baths: 4,
      size: 4100,
      image: "/beachfront-property-ocean-view-luxury-home.jpg",
      rating: 5.0,
      savedDate: "Nov 10, 2024",
    },
  ])

  const removeFavorite = (id) => {
    setFavorites(favorites.filter((prop) => prop.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-black dark:to-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-black shadow-sm border-b dark:border-yellow-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SS</span>
            </div>
            <h1 className="text-2xl font-bold text-amber-900">Shelter Square</h1>
          </Link>
          <Link href="/" className="flex items-center gap-2 text-gray-700 hover:text-amber-600 font-medium">
            <ChevronLeft size={20} />
            Back
          </Link>
        </div>
      </nav>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <Heart className="fill-red-500 text-red-500" size={40} />
            Your Favorites
          </h1>
          <p className="text-xl text-gray-600">
            {favorites.length} {favorites.length === 1 ? "property" : "properties"} saved
          </p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Favorites Yet</h2>
            <p className="text-gray-600 mb-8">Start saving properties you love!</p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 transition"
            >
              Browse Properties
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image || "/placeholder.svg"}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <button
                    onClick={() => removeFavorite(property.id)}
                    className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition"
                  >
                    <Heart size={24} className="fill-red-500 text-red-500" />
                  </button>
                  <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full">
                    <span className="text-sm text-gray-600">Saved {property.savedDate}</span>
                  </div>
                </div>

                <div className="p-6">
                  <Link href={`/property/${property.id}`}>
                    <h3 className="text-xl font-bold text-gray-900 hover:text-amber-600 transition mb-2">
                      {property.title}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-1 text-gray-600 mb-4">
                    <MapPin size={16} />
                    <span className="text-sm">{property.location}</span>
                  </div>

                  <div className="flex gap-6 mb-6 text-gray-600 text-sm font-medium">
                    <div className="flex items-center gap-1">
                      <Bed size={18} />
                      <span>{property.beds}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath size={18} />
                      <span>{property.baths}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Square size={18} />
                      <span>{property.size.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-3xl font-bold text-amber-600">{property.price}</span>
                    <Link
                      href={`/property/${property.id}`}
                      className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition font-semibold"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
