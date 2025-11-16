"use client"

import Link from "next/link"
import { Home, Package, MessageSquare, BarChart3 } from "lucide-react"

export default function VendorSidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "properties", label: "Properties", icon: Package },
    { id: "inquiries", label: "Inquiries", icon: MessageSquare },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ]

  return (
    <aside className="w-64 bg-white border-r border-blue-200 p-6 h-screen sticky top-0">
      <div className="mb-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold font-heading">VP</span>
          </div>
          <h2 className="text-lg font-heading font-bold text-slate-900">Vendor</h2>
        </Link>
      </div>

      <nav className="space-y-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition font-body font-medium ${
                activeTab === tab.id ? "bg-blue-100 text-blue-600" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon size={20} />
              {tab.label}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
