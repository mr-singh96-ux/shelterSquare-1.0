"use client"

import { useEffect, useState } from "react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function Home() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/properties")
      .then((res) => res.json())
      .then((data) => {
        setProperties(data.properties || data || [])
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching properties:", error)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center px-[5%] py-20 max-w-7xl mx-auto">
        <div className="hero-content">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
            Find Your Dream Home with Shelter Square
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Discover exceptional properties in prime locations across India. From luxurious penthouses to serene
            suburban villas, we bring your perfect home within reach.
          </p>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <Link href="/properties">
              <button className="bg-primary text-primary-foreground px-10 py-4 rounded-lg font-semibold hover:opacity-90 transition transform hover:-translate-y-0.5">
                Explore Properties
              </button>
            </Link>
            <Link href="/about">
              <button className="border-2 border-primary text-primary px-10 py-4 rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition">
                Learn More
              </button>
            </Link>
          </div>
        </div>
        <div className="relative h-96 md:h-full min-h-96">
          <img
            src="/modern-luxury-villa-exterior-with-pool.jpg"
            alt="Dream Home"
            className="w-full h-full object-cover rounded-2xl shadow-2xl"
          />
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-12 px-[5%] py-16 max-w-7xl mx-auto bg-muted rounded-xl">
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">500+</div>
          <div className="text-muted-foreground font-medium">Premium Properties</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">10K+</div>
          <div className="text-muted-foreground font-medium">Happy Clients</div>
        </div>
        <div className="text-center">
          <div className="text-4xl font-bold text-primary mb-2">₹200Cr+</div>
          <div className="text-muted-foreground font-medium">Properties Sold</div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="px-[5%] py-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Properties</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked selections from our exclusive portfolio of luxury homes across India
          </p>
        </div>
        {loading ? (
          <div className="text-center py-12">Loading properties...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties && properties.length > 0 ? (
              properties.slice(0, 6).map((property) => (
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

      {/* Features Section */}
      <section className="bg-muted px-[5%] py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Choose Shelter Square?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Expert Guidance",
                desc: "Our experienced agents provide personalized guidance every step of your journey.",
              },
              {
                icon: "🏆",
                title: "Premium Selection",
                desc: "Access an exclusive portfolio of verified, high-quality properties.",
              },
              {
                icon: "💰",
                title: "Best Deals",
                desc: "Competitive pricing and flexible financing options for your dream home.",
              },
              { icon: "🔐", title: "Secure Process", desc: "Complete transparency and security in every transaction." },
              {
                icon: "📱",
                title: "Digital Tools",
                desc: "Advanced virtual tours, 3D walkthroughs, and instant notifications.",
              },
              { icon: "⭐", title: "24/7 Support", desc: "Round-the-clock customer support for all your queries." },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-card text-card-foreground p-8 rounded-xl border border-border hover:border-primary transition text-center"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-[5%] py-20 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Team</h2>
          <p className="text-lg text-muted-foreground">The minds behind Shelter Square</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Harshdeep Singh", id: "2410990330" },
            { name: "Ishwardeep Singh", id: "2410990365" },
            { name: "Kabirjeet Singh", id: "2410990370" },
            { name: "Kiratbir Singh", id: "2410990383" },
          ].map((member, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-xl p-6 text-center hover:border-primary transition transform hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="w-20 h-20 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">{member.name.charAt(0)}</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
              <p className="text-muted-foreground font-mono">{member.id}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground text-center px-[5%] py-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Find Your Perfect Home?</h2>
        <p className="text-lg mb-8 opacity-95 max-w-2xl mx-auto">
          Join thousands of satisfied homeowners who found their dream property with Shelter Square
        </p>
        <Link href="/properties" onClick={() => console.log("CTA clicked")}>
          <button className="bg-primary-foreground text-primary px-12 py-4 rounded-lg font-bold hover:opacity-90 transition transform hover:-translate-y-1">
            Get Started Today
          </button>
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border text-foreground px-[5%] py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">About Shelter Square</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted partner in finding the perfect home since 2015.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Browse Properties", "About Us", "Agents", "Blog"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="mailto:info@sheltersquare.com" className="hover:text-primary transition">
                  info@sheltersquare.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="hover:text-primary transition">
                  +91 98765 43210
                </a>
              </li>
              <li>Mumbai, Maharashtra, India</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
            <ul className="space-y-2">
              {["Facebook", "Instagram", "Twitter", "LinkedIn"].map((social) => (
                <li key={social}>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition">
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Shelter Square. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </footer>
    </div>
  )
}
