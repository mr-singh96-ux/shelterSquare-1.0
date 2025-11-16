"use client"

import { TrendingUp, Star, Award } from "lucide-react"

export function FeaturedPromotions() {
  const promotions = [
    {
      id: 1,
      title: "Limited Time Offer",
      description: "Get 15% off on all premium properties",
      icon: TrendingUp,
      color: "from-emerald-500 to-emerald-600",
      textColor: "text-emerald-300",
      bgColor: "bg-emerald-500/20",
    },
    {
      id: 2,
      title: "Top Rated",
      description: "4.9/5 average rating from 5000+ buyers",
      icon: Star,
      color: "from-amber-500 to-amber-600",
      textColor: "text-amber-300",
      bgColor: "bg-amber-500/20",
    },
    {
      id: 3,
      title: "Award Winning",
      description: "Best Real Estate Platform 2024",
      icon: Award,
      color: "from-blue-500 to-blue-600",
      textColor: "text-blue-300",
      bgColor: "bg-blue-500/20",
    },
  ]

  return (
    <section className="relative py-16 px-6">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12 text-center animate-fade-up">
          <div className="inline-block px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded-full mb-4 animate-bounce-in">
            <span className="text-cyan-300 text-sm font-semibold">Special Offers</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">Exclusive Promotions</h3>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Limited time offers and exclusive benefits for our members
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {promotions.map((promo, index) => {
            const Icon = promo.icon
            return (
              <div
                key={promo.id}
                className={`group relative p-8 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur border border-emerald-500/30 rounded-2xl hover:border-emerald-400/60 transition duration-300 hover:shadow-xl hover:shadow-${promo.color.split("-")[1]}-500/20 animate-fade-up overflow-hidden`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${promo.color} opacity-0 group-hover:opacity-10 transition duration-300 rounded-2xl`}
                ></div>

                <div className="relative">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${promo.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition group-hover:animate-spin`}
                    style={{ animationDuration: "3s" }}
                  >
                    <Icon size={28} className="text-white" />
                  </div>

                  <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-emerald-400 transition">
                    {promo.title}
                  </h4>
                  <p className="text-slate-300 text-lg mb-6">{promo.description}</p>

                  <button
                    className={`px-6 py-2 bg-gradient-to-r ${promo.color} text-white rounded-xl hover:shadow-lg transition font-semibold text-sm hover:scale-105 duration-300`}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
