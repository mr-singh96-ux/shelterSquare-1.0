"use client"

import { useState } from "react"
import { MessageSquare, Mail, Phone, Calendar } from "lucide-react"
import Link from "next/link"

export default function VendorInquiries() {
  const [selectedInquiry, setSelectedInquiry] = useState(null)

  const inquiries = [
    {
      id: 1,
      customerName: "Ram Singh",
      customerEmail: "ramsingh@sheltersquare.com",
      phone: "+91 1234567890",
      property: "Luxury Modern Villa",
      message: "Interested in scheduling a tour next week",
      date: "Nov 18, 2024",
      status: "pending",
      priority: "high",
    },
    {
      id: 2,
      customerName: "Allah Singh",
      customerEmail: "allahsingh@sheltersquare.com",
      phone: "+91 1234567890",
      property: "Smart Home Estate",
      message: "What financing options are available?",
      date: "Nov 17, 2024",
      status: "replied",
      priority: "medium",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-blue-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <Link href="/vendor" className="text-blue-600 font-heading font-semibold hover:text-blue-700">
            ← Back to Dashboard
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-heading font-bold text-slate-900 mb-8">Customer Inquiries</h1>

        <div className="space-y-4">
          {inquiries.map((inquiry) => (
            <div
              key={inquiry.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-blue-200 p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-heading font-bold text-slate-900">{inquiry.customerName}</h3>
                  <p className="text-sm text-slate-600 font-body mt-1">{inquiry.property}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-heading font-semibold whitespace-nowrap ${
                    inquiry.status === "replied" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {inquiry.status === "replied" ? "Replied" : "Pending"}
                </span>
              </div>

              <p className="text-slate-600 font-body mb-4">{inquiry.message}</p>

              <div className="grid grid-cols-3 gap-4 mb-4 pt-4 border-t border-blue-200">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-blue-600" />
                  <a
                    href={`mailto:${inquiry.customerEmail}`}
                    className="text-sm text-blue-600 hover:underline font-body"
                  >
                    {inquiry.customerEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-blue-600" />
                  <a href={`tel:${inquiry.phone}`} className="text-sm text-blue-600 hover:underline font-body">
                    {inquiry.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-blue-600" />
                  <span className="text-sm text-slate-600 font-body">{inquiry.date}</span>
                </div>
              </div>

              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-heading font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2">
                <MessageSquare size={18} /> Reply
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
