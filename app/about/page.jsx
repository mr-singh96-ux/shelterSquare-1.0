"use client"

import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      {/* Hero Section */}
      <section className="px-[5%] py-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">About Shelter Square</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in finding dream homes across India since 2015
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <img
              src="/luxury-interior.jpg"
              alt="Luxury Interior"
              className="w-full h-96 object-cover rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Founded in 2015, Shelter Square began with a simple mission: to help families find their perfect homes
              across India. What started as a small real estate consultancy in Mumbai has grown into one of India's most
              trusted property platforms.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Today, we've helped over 10,000 families find their dream properties, from luxury penthouses in Mumbai to
              serene villas in Bangalore and everything in between.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 mb-20 bg-muted rounded-xl px-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">10+</div>
            <div className="text-muted-foreground font-medium">Years of Excellence</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">10K+</div>
            <div className="text-muted-foreground font-medium">Happy Families</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-primary mb-2">500+</div>
            <div className="text-muted-foreground font-medium">Premium Properties</div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Customer First",
                desc: "Your satisfaction and dream home are our top priorities in every interaction.",
              },
              {
                icon: "🤝",
                title: "Trust & Transparency",
                desc: "Complete transparency in pricing, documentation, and every step of the process.",
              },
              {
                icon: "⭐",
                title: "Quality Assurance",
                desc: "Every property is verified and meets our stringent quality standards.",
              },
              {
                icon: "💡",
                title: "Innovation",
                desc: "Using cutting-edge technology to make property search seamless and efficient.",
              },
              {
                icon: "🏆",
                title: "Excellence",
                desc: "Committed to delivering exceptional service and exceeding expectations.",
              },
              {
                icon: "🌱",
                title: "Sustainability",
                desc: "Promoting eco-friendly properties and sustainable living solutions.",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="bg-card text-card-foreground p-8 rounded-xl border border-border hover:border-primary transition text-center"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-foreground mb-6 text-center">Meet Our Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 text-center">
            Our experienced real estate professionals are dedicated to helping you find your perfect home
          </p>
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground text-center px-[5%] py-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Find Your Dream Home?</h2>
        <p className="text-lg mb-8 opacity-95 max-w-2xl mx-auto">
          Let our expert team help you discover the perfect property that matches your vision
        </p>
        <Link href="/signup" onClick={() => console.log("CTA clicked")}>
          <button className="bg-primary-foreground text-primary px-12 py-4 rounded-lg font-bold hover:opacity-90 transition transform hover:-translate-y-1">
            Get Started Today
          </button>
        </Link>
      </section>

      {/* Footer Section */}
      <footer className="bg-card border-t border-border text-foreground px-[5%] py-12">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Shelter Square. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
