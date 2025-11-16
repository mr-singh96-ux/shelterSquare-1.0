"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Home,
  LogOut,
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  Clock,
  TrendingUp,
  Users,
  DollarSign,
  Search,
  X,
  Send,
  IndianRupee,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function VendorDashboard() {
  const router = useRouter()
  const { user, logout } = useAuth()

  useEffect(() => {
    if (!user || user.role !== "vendor") {
      router.push("/login")
    }
  }, [user, router])

  const [activeTab, setActiveTab] = useState("overview")
  const [addPropertyOpen, setAddPropertyOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [inquiryDetailOpen, setInquiryDetailOpen] = useState(false)
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [inquiryMessages, setInquiryMessages] = useState({})
  const [currentMessage, setCurrentMessage] = useState("")
  const messageEndRef = useRef(null)

  // Form state for new property
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    beds: "",
    baths: "",
    size: "",
    description: "",
  })

  const vendorInfo = {
    name: "Sarah Johnson",
    company: "Premium Properties Co.",
    email: "sarah@premiumprops.com",
    phone: "+91 98765 12345",
    memberSince: "January 2023",
    totalProperties: 2,
    activeListings: 8,
    totalLeads: 24,
  }

  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "Luxury Modern Villa",
      location: "Downtown District",
      price: "₹8,50,00,000",
      beds: 4,
      baths: 3,
      size: 3200,
      image: "/modern-luxury-villa-exterior-with-pool.jpg",
      status: "active",
      views: 156,
      inquiries: 5,
      createdAt: "2024-11-01",
    },
    {
      id: 2,
      title: "Smart Home Estate",
      location: "Tech District",
      price: "₹11,00,00,000",
      beds: 4,
      baths: 3,
      size: 3600,
      image: "/smart-home-modern-estate-technology-integrated.jpg",
      status: "active",
      views: 89,
      inquiries: 3,
      createdAt: "2024-10-15",
    },
  ])

  const [inquiries, setInquiries] = useState([
    {
      id: 1,
      customerName: "Allah Singh",
      customerEmail: "allahsingh@sheltersquare.com",
      customerPhone: "+91 98765 11122",
      propertyId: 1,
      propertyTitle: "Luxury Modern Villa",
      message: "Interested in scheduling a tour",
      status: "pending",
      date: "Nov 18, 2024",
      messages: [{ role: "customer", text: "Interested in scheduling a tour", timestamp: "10:30 AM" }],
    },
    {
      id: 2,
      customerName: "Bachitar Singh",
      customerEmail: "bachitarsingh@sheltersquare.com",
      customerPhone: "+91 98765 22233",
      propertyId: 2,
      propertyTitle: "Smart Home Estate",
      message: "What is the final asking price?",
      status: "replied",
      date: "Nov 17, 2024",
      messages: [
        { role: "customer", text: "What is the final asking price?", timestamp: "2:15 PM" },
        {
          role: "vendor",
          text: "The asking price is ₹11,00,00,000. Flexible for serious buyers.",
          timestamp: "3:45 PM",
        },
      ],
    },
    {
      id: 3,
      customerName: "Deep Singh",
      customerEmail: "deepsingh@sheltersquare.com",
      customerPhone: "+91 98765 33344",
      propertyId: 1,
      propertyTitle: "Luxury Modern Villa",
      message: "Can you provide more details about financing?",
      status: "pending",
      date: "Nov 16, 2024",
      messages: [{ role: "customer", text: "Can you provide more details about financing?", timestamp: "9:00 AM" }],
    },
  ])

  const stats = [
    {
      label: "Total Properties",
      value: vendorInfo.totalProperties,
      icon: Home,
      color: "from-primary via-secondary to-primary",
      bg: "bg-card",
    },
    {
      label: "Active Listings",
      value: vendorInfo.activeListings,
      icon: TrendingUp,
      color: "from-green-500 to-emerald-400",
      bg: "bg-card",
    },
    {
      label: "Total Inquiries",
      value: vendorInfo.totalLeads,
      icon: Users,
      color: "from-purple-500 to-pink-400",
      bg: "bg-card",
    },
    {
      label: "Revenue Potential",
      value: "₹125 Cr",
      icon: IndianRupee,
      color: "from-orange-500 to-red-400",
      bg: "bg-card",
    },
  ]

  const handleAddProperty = (e) => {
    e.preventDefault()
    const newProperty = {
      id: properties.length + 1,
      ...formData,
      image: "/placeholder.svg",
      status: "active",
      views: 0,
      inquiries: 0,
      createdAt: new Date().toISOString().split("T")[0],
    }
    setProperties([...properties, newProperty])
    setFormData({ title: "", location: "", price: "", beds: "", baths: "", size: "", description: "" })
    setAddPropertyOpen(false)
  }

  const handleDeleteProperty = (id) => {
    setProperties(properties.filter((p) => p.id !== id))
  }

  const handleSendMessage = (e, inquiryId) => {
    e.preventDefault()
    if (!currentMessage.trim()) return

    setInquiryMessages((prev) => ({
      ...prev,
      [inquiryId]: [
        ...(prev[inquiryId] || []),
        {
          role: "vendor",
          text: currentMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ],
    }))

    // Update inquiry status to replied
    setInquiries(inquiries.map((inq) => (inq.id === inquiryId ? { ...inq, status: "replied" } : inq)))

    setCurrentMessage("")
  }

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [inquiryMessages])

  const filteredInquiries = inquiries.filter(
    (inq) =>
      inq.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.propertyTitle.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-primary via-secondary to-primary rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <Home size={20} className="text-primary-foreground" strokeWidth={2.5} />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-card"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-none">
                Vendor Portal
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Shelter Square</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <button
              onClick={handleLogout}
              className="p-2 text-muted-foreground hover:text-primary transition hover:bg-primary/10 rounded-lg"
            >
              <LogOut size={24} />
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <h1 className="text-4xl font-heading font-bold text-foreground mb-2">Welcome back, {vendorInfo.name}!</h1>
          <p className="text-muted-foreground font-body">Manage your properties and customer inquiries</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div
                key={idx}
                className={`bg-card rounded-2xl shadow-md p-6 border border-border hover:shadow-lg transition animate-slide-bottom`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-muted-foreground text-sm font-heading font-semibold">{stat.label}</p>
                  <div className={`p-2 bg-gradient-to-br ${stat.color} rounded-lg`}>
                    <Icon size={20} className="text-white" />
                  </div>
                </div>
                <p className="text-3xl font-heading font-bold text-foreground">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-border mb-8 overflow-x-auto">
          {["overview", "properties", "inquiries", "analytics"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 font-heading font-semibold border-b-2 transition whitespace-nowrap ${
                activeTab === tab
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-up">
            <div className="bg-card rounded-2xl shadow-md p-8 border border-border">
              <h3 className="text-2xl font-heading font-bold text-foreground mb-6">Recent Inquiries</h3>
              <div className="space-y-4">
                {inquiries.slice(0, 3).map((inq) => (
                  <div
                    key={inq.id}
                    className="flex items-center justify-between p-4 border border-border rounded-xl hover:shadow-md transition"
                  >
                    <div className="flex-1">
                      <p className="font-heading font-semibold text-foreground">{inq.customerName}</p>
                      <p className="text-sm text-muted-foreground font-body">{inq.propertyTitle}</p>
                      <p className="text-xs text-muted-foreground font-body mt-1">{inq.message}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${
                          inq.status === "replied"
                            ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100"
                        }`}
                      >
                        {inq.status === "replied" ? "Replied" : "Pending"}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedInquiry(inq)
                          setInquiryDetailOpen(true)
                        }}
                        className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-heading font-semibold hover:bg-primary/90 transition"
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Properties Tab */}
        {activeTab === "properties" && (
          <div className="animate-fade-up">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-heading font-bold text-foreground">My Properties</h3>
              <button
                onClick={() => setAddPropertyOpen(true)}
                className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg font-heading font-semibold hover:shadow-lg transition flex items-center gap-2"
              >
                <Plus size={20} /> Add Property
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((prop) => (
                <div
                  key={prop.id}
                  className="bg-card rounded-2xl shadow-md overflow-hidden border border-border hover:shadow-lg transition"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={prop.image || "/placeholder.svg"}
                      alt={prop.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-heading font-semibold ${
                          prop.status === "active" ? "bg-green-500 text-white" : "bg-gray-500 text-white"
                        }`}
                      >
                        {prop.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-lg font-heading font-bold text-foreground mb-1">{prop.title}</h4>
                    <p className="text-sm text-muted-foreground font-body mb-3">{prop.location}</p>
                    <div className="flex gap-4 text-sm text-muted-foreground font-body mb-4">
                      <span>{prop.beds} bd</span>
                      <span>{prop.baths} ba</span>
                      <span>{prop.size} sqft</span>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xl font-heading font-bold text-primary">{prop.price}</span>
                      <div className="flex gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Eye size={16} /> {prop.views}
                        </div>
                        <div className="flex items-center gap-1">
                          <MessageSquare size={16} /> {prop.inquiries}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-4 border-t border-border">
                      <button className="flex-1 px-3 py-2 border border-primary text-primary rounded-lg text-sm font-heading font-semibold hover:bg-primary/10 transition flex items-center justify-center gap-1">
                        <Edit size={16} /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProperty(prop.id)}
                        className="flex-1 px-3 py-2 border border-destructive text-destructive rounded-lg text-sm font-heading font-semibold hover:bg-destructive/10 transition flex items-center justify-center gap-1"
                      >
                        <Trash2 size={16} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inquiries Tab */}
        {activeTab === "inquiries" && (
          <div className="animate-fade-up">
            <div className="mb-6">
              <div className="relative">
                <Search size={20} className="absolute left-4 top-3 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search inquiries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                />
              </div>
            </div>
            <div className="space-y-4">
              {filteredInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition border border-border"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-heading font-bold text-foreground">{inq.customerName}</h4>
                      <p className="text-sm text-muted-foreground font-body">{inq.propertyTitle}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-heading font-semibold whitespace-nowrap ${
                        inq.status === "replied"
                          ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-100"
                      }`}
                    >
                      {inq.status === "replied" ? "Replied" : "Pending"}
                    </span>
                  </div>
                  <p className="text-muted-foreground font-body mb-4">{inq.message}</p>
                  <div className="grid grid-cols-2 gap-4 mb-4 pt-4 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground font-body">Email</p>
                      <p className="font-heading font-semibold text-foreground">{inq.customerEmail}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-body">Phone</p>
                      <p className="font-heading font-semibold text-foreground">{inq.customerPhone}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedInquiry(inq)
                      setInquiryDetailOpen(true)
                    }}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-heading font-semibold hover:bg-primary/90 transition"
                  >
                    View & Reply
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="animate-fade-up space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl shadow-md p-6 border border-border">
                <h3 className="text-lg font-heading font-bold text-foreground mb-4">Views & Inquiries</h3>
                <div className="space-y-4">
                  {properties.map((prop) => (
                    <div key={prop.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-heading font-semibold text-foreground">{prop.title}</p>
                        <p className="text-xs text-muted-foreground font-body">{prop.location}</p>
                      </div>
                      <div className="flex gap-6">
                        <div className="text-right">
                          <p className="text-lg font-heading font-bold text-foreground">{prop.views}</p>
                          <p className="text-xs text-muted-foreground font-body">Views</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-heading font-bold text-foreground">{prop.inquiries}</p>
                          <p className="text-xs text-muted-foreground font-body">Inquiries</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-2xl shadow-md p-6 border border-border">
                <h3 className="text-lg font-heading font-bold text-foreground mb-4">Inquiry Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock size={20} className="text-yellow-600 dark:text-yellow-400" />
                      <p className="font-heading font-semibold text-foreground">Pending Replies</p>
                    </div>
                    <p className="text-2xl font-heading font-bold text-yellow-600 dark:text-yellow-400">
                      {inquiries.filter((i) => i.status === "pending").length}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle size={20} className="text-green-600 dark:text-green-400" />
                      <p className="font-heading font-semibold text-foreground">Replied</p>
                    </div>
                    <p className="text-2xl font-heading font-bold text-green-600 dark:text-green-400">
                      {inquiries.filter((i) => i.status === "replied").length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add Property Modal */}
      {addPropertyOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full max-w-2xl max-h-96 overflow-y-auto border border-border animate-scale-in">
            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-3xl font-heading font-bold text-foreground">Add New Property</h2>
                <button
                  onClick={() => setAddPropertyOpen(false)}
                  className="text-muted-foreground hover:text-foreground text-2xl"
                >
                  ✕
                </button>
              </div>
              <form onSubmit={handleAddProperty} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Property Title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                  />
                  <input
                    type="text"
                    placeholder="Price"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                    className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                  />
                  <input
                    type="number"
                    placeholder="Bedrooms"
                    value={formData.beds}
                    onChange={(e) => setFormData({ ...formData, beds: e.target.value })}
                    required
                    className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                  />
                  <input
                    type="number"
                    placeholder="Bathrooms"
                    value={formData.baths}
                    onChange={(e) => setFormData({ ...formData, baths: e.target.value })}
                    required
                    className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                  />
                  <input
                    type="number"
                    placeholder="Square Footage"
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    required
                    className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                  />
                </div>
                <textarea
                  placeholder="Property Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground font-body"
                  rows="3"
                />
                <div className="flex gap-4 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-heading font-semibold hover:bg-primary/90 transition"
                  >
                    Add Property
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddPropertyOpen(false)}
                    className="flex-1 px-6 py-3 border border-primary text-primary rounded-lg font-heading font-semibold hover:bg-primary/10 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Reply Modal */}
      {inquiryDetailOpen && selectedInquiry && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-end sm:justify-end p-4">
          <div className="bg-card rounded-2xl shadow-2xl w-full sm:w-96 h-full sm:h-auto max-h-[600px] flex flex-col border border-border animate-slide-bottom">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-lg font-heading font-bold text-foreground">{selectedInquiry.customerName}</h3>
                <p className="text-xs text-muted-foreground font-body">{selectedInquiry.propertyTitle}</p>
              </div>
              <button
                onClick={() => setInquiryDetailOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-4 border-b border-border space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MessageSquare size={16} className="text-primary" />
                <a href={`mailto:${selectedInquiry.customerEmail}`} className="text-primary font-body hover:underline">
                  {selectedInquiry.customerEmail}
                </a>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background">
              {(inquiryMessages[selectedInquiry.id] || selectedInquiry.messages || []).map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === "vendor" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`px-4 py-2 rounded-lg max-w-xs ${
                      msg.role === "vendor"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-foreground border border-border"
                    }`}
                  >
                    <p className="text-sm font-body">{msg.text}</p>
                    <p className="text-xs mt-1 opacity-70">{msg.timestamp}</p>
                  </div>
                </div>
              ))}
              <div ref={messageEndRef} />
            </div>

            <form
              onSubmit={(e) => handleSendMessage(e, selectedInquiry.id)}
              className="p-4 border-t border-border flex gap-2"
            >
              <input
                type="text"
                value={currentMessage}
                onChange={(e) => setCurrentMessage(e.target.value)}
                placeholder="Type your response..."
                className="flex-1 px-4 py-2 border border-border rounded-lg font-body focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary-foreground"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-heading font-semibold"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
