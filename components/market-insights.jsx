"use client"

import { TrendingUp, Users, Home, DollarSign } from "lucide-react"

export function MarketInsights() {
  const insights = [
    {
      id: 1,
      icon: TrendingUp,
      label: "Market Growth",
      value: "+23%",
      description: "Year-over-year property value increase",
    },
    {
      id: 2,
      icon: DollarSign,
      label: "Avg. Investment",
      value: "$875K",
      description: "Average property investment in our platform",
    },
    {
      id: 3,
      icon: Users,
      label: "Active Buyers",
      value: "45K+",
      description: "Verified users actively searching",
    },
    {
      id: 4,
      icon: Home,
      label: "Properties Listed",
      value: "2.3K",
      description: "Premium properties available now",
    },
  ]

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12 text-center animate-fade-up">
          <div className="inline-block px-4 py-2 bg-rose-500/20 border border-rose-500/50 rounded-full mb-4 animate-bounce-in">
            <span className="text-rose-300 text-sm font-semibold">Market Analysis</span>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">Real Estate Market Insights</h3>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Data-driven insights into the current real estate market and investment opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {insights.map((insight, index) => {
            const Icon = insight.icon
            return (
              <div
                key={insight.id}
                className="group relative p-8 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur border border-rose-500/30 rounded-2xl hover:border-rose-400/60 transition duration-300 hover:shadow-xl hover:shadow-rose-500/10 animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-rose-500/10 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"></div>

                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-orange-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                    <Icon size={24} className="text-white" />
                  </div>

                  <p className="text-sm font-semibold text-rose-300 uppercase tracking-wide mb-2">{insight.label}</p>
                  <div className="text-4xl font-bold text-white mb-3">{insight.value}</div>
                  <p className="text-slate-300 text-sm">{insight.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
