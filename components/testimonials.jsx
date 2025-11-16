"use client"

import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Bobby Sharma",
      role: "Homeowner",
      content:
        "Shelter Square made finding my dream home incredibly easy. The AI-powered recommendations were spot on, and the virtual tours saved me countless hours.",
      rating: 5,
      image: "/professional-woman.png",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Real Estate Investor",
      content:
        "The platform's market insights and analytics helped me make informed investment decisions. ROI has been excellent, and the support team is fantastic.",
      rating: 5,
      image: "/professional-man.png",
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "First-Time Buyer",
      content:
        "I was overwhelmed at first, but Shelter Square's guided experience made everything simple. From search to closing, it was seamless.",
      rating: 5,
      image: "/young-woman.jpg",
    },
    {
      id: 4,
      name: "David Park",
      role: "Property Manager",
      content:
        "Managing multiple properties is now effortless. The dashboard and automation tools have saved us so much time and money.",
      rating: 5,
      image: "/business-man.jpg",
    },
  ]

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12 text-center animate-fade-up">
          <div className="inline-block px-4 py-2 bg-indigo-500/20 border border-indigo-500/50 rounded-full mb-4 animate-bounce-in">
            <span className="text-indigo-300 text-sm font-semibold">Success Stories</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">What Our Users Say</h3>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Join thousands of satisfied customers who found their perfect home through Shelter Square
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur border border-indigo-500/30 rounded-2xl hover:border-indigo-400/60 transition duration-300 hover:shadow-xl hover:shadow-indigo-500/10 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote size={20} className="text-indigo-400/40" />
                </div>

                <p className="text-slate-300 mb-6 leading-relaxed">{testimonial.content}</p>

                <div className="flex items-center gap-3 pt-4 border-t border-indigo-500/20">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border border-indigo-500/30"
                  />
                  <div>
                    <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                    <p className="text-indigo-300 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
