"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Heart, MapPin, Bed, Bath, Square, Search, X, ChevronLeft, Star, Filter } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function SearchPage() {
  const [filters, setFilters] = useState({
    location: "",
    priceMin: "",
    priceMax: "",
    bedrooms: "",
    bathrooms: "",
    minSize: "",
    propertyType: "all",
    sort: "newest",
  })

  const [isFilterOpen, setIsFilterOpen] = useState(true)
  const [savedProperties, setSavedProperties] = useState(new Set())
  const [allProperties, setAllProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProperties() {
      try {
        console.log("   Fetching properties from API...")
        const response = await fetch("/api/properties")

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()
        console.log("   Properties fetched successfully:", data.length)
        setAllProperties(data)
      } catch (error) {
        console.error("   Failed to fetch properties:", error)
        setAllProperties([])
      } finally {
        setLoading(false)
      }
    }
    fetchProperties()
  }, [])

  const toggleSaved = (id) => {
    const newSaved = new Set(savedProperties)
    if (newSaved.has(id)) {
      newSaved.delete(id)
    } else {
      newSaved.add(id)
    }
    setSavedProperties(newSaved)
  }

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const resetFilters = () => {
    setFilters({
      location: "",
      priceMin: "",
      priceMax: "",
      bedrooms: "",
      bathrooms: "",
      minSize: "",
      propertyType: "all",
      sort: "newest",
    })
  }

  const results = allProperties.filter((prop) => {
    const price = prop.priceValue
    const priceMin = filters.priceMin ? Number.parseInt(filters.priceMin) : 0
    const priceMax = filters.priceMax ? Number.parseInt(filters.priceMax) : Number.POSITIVE_INFINITY

    return (
      (!filters.location || prop.location.toLowerCase().includes(filters.location.toLowerCase())) &&
      (!filters.bedrooms || prop.beds >= Number.parseInt(filters.bedrooms)) &&
      (!filters.bathrooms || prop.baths >= Number.parseInt(filters.bathrooms)) &&
      (!filters.minSize || prop.size >= Number.parseInt(filters.minSize)) &&
      (!filters.propertyType || filters.propertyType === "all" || prop.type === filters.propertyType) &&
      price >= priceMin &&
      price <= priceMax
    )
  })

  if (filters.sort === "price-low") {
    results.sort((a, b) => a.priceValue - b.priceValue)
  } else if (filters.sort === "price-high") {
    results.sort((a, b) => b.priceValue - a.priceValue)
  } else if (filters.sort === "rating") {
    results.sort((a, b) => b.rating - a.rating)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow-sm border-b dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-600 dark:bg-amber-500 rounded-lg flex items-center justify-center">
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Search Properties</h1>
          <p className="text-gray-600 dark:text-slate-400">Found {results.length} properties matching your criteria</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`${isFilterOpen ? "block" : "hidden"} lg:block`}>
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-6 sticky top-24 border dark:border-slate-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Filter size={20} />
                  Filters
                </h2>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded"
                >
                  <X size={20} className="dark:text-white" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="City or area"
                    value={filters.location}
                    onChange={(e) => handleFilterChange("location", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                  />
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                    Price Range (₹)
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.priceMin}
                      onChange={(e) => handleFilterChange("priceMin", e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 text-sm bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.priceMax}
                      onChange={(e) => handleFilterChange("priceMax", e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 text-sm bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Bedrooms */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                    Minimum Bedrooms
                  </label>
                  <select
                    value={filters.bedrooms}
                    onChange={(e) => handleFilterChange("bedrooms", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>

                {/* Bathrooms */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                    Minimum Bathrooms
                  </label>
                  <select
                    value={filters.bathrooms}
                    onChange={(e) => handleFilterChange("bathrooms", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>

                {/* Square Feet */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                    Minimum Square Feet
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 2500"
                    value={filters.minSize}
                    onChange={(e) => handleFilterChange("minSize", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                  />
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                    Property Type
                  </label>
                  <select
                    value={filters.propertyType}
                    onChange={(e) => handleFilterChange("propertyType", e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                  >
                    <option value="all">All Types</option>
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Townhouse">Townhouse</option>
                  </select>
                </div>

                {/* Reset Button */}
                <button
                  onClick={resetFilters}
                  className="w-full py-2 border border-gray-300 dark:border-slate-600 text-gray-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {/* Sort Options */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition text-gray-900 dark:text-white"
              >
                <Filter size={18} />
                Filters
              </button>
              <div className="flex items-center gap-2">
                <span className="text-gray-600 dark:text-slate-400 font-medium">Sort by:</span>
                <select
                  value={filters.sort}
                  onChange={(e) => handleFilterChange("sort", e.target.value)}
                  className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Property Cards */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg border dark:border-slate-700 animate-pulse"
                  >
                    <div className="h-48 bg-slate-200 dark:bg-slate-700"></div>
                    <div className="p-4 space-y-4">
                      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded"></div>
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-xl border dark:border-slate-700">
                <Search size={64} className="mx-auto text-gray-300 dark:text-slate-600 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Properties Found</h2>
                <p className="text-gray-600 dark:text-slate-400 mb-8">Try adjusting your search criteria</p>
                <button
                  onClick={resetFilters}
                  className="inline-block px-8 py-3 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 transition"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {results.map((property) => (
                  <div
                    key={property.id}
                    className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition group cursor-pointer border dark:border-slate-700"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={property.image || "/placeholder.svg"}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                      <button
                        onClick={() => toggleSaved(property.id)}
                        className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 dark:hover:bg-slate-700 transition"
                      >
                        <Heart
                          size={20}
                          className={
                            savedProperties.has(property.id)
                              ? "fill-red-500 text-red-500"
                              : "text-gray-400 dark:text-white"
                          }
                        />
                      </button>
                      <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full flex items-center gap-1">
                        <Star
                          size={14}
                          className="fill-yellow-400 text-yellow-400 dark:fill-yellow-300 dark:text-yellow-300"
                        />
                        <span className="font-semibold text-sm text-gray-900 dark:text-white">{property.rating}</span>
                      </div>
                    </div>

                    <div className="p-4">
                      <Link href={`/property/${property.id}`}>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition mb-1">
                          {property.title}
                        </h3>
                      </Link>

                      <div className="flex items-center gap-1 text-gray-600 dark:text-slate-400 mb-3">
                        <MapPin size={14} />
                        <span className="text-sm">{property.location}</span>
                      </div>

                      <div className="flex gap-4 mb-4 text-gray-600 dark:text-slate-400 text-xs font-medium">
                        <div className="flex items-center gap-1">
                          <Bed size={14} />
                          <span>{property.beds}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bath size={14} />
                          <span>{property.baths}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Square size={14} />
                          <span>{property.size.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-slate-700">
                        <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">{property.price}</span>
                        <Link
                          href={`/property/${property.id}`}
                          className="px-3 py-1 bg-amber-600 text-white text-sm rounded-lg hover:bg-amber-700 dark:hover:bg-amber-500 transition font-semibold"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
