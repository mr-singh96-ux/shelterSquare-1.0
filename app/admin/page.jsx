"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Users, Building2, Home, BarChart3, LogOut, Menu, X, Search, Edit, Trash2, Eye } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function AdminDashboard() {
  const router = useRouter()
  const { user, logout } = useAuth()

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [user, router])

  const [activeTab, setActiveTab] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: "Allah Singh",
      email: "allahsingh@shletersquare.com",
      phone: "+91 98765 11122",
      joinDate: "Nov 15, 2024",
      inquiries: 3,
      status: "active",
    },
    {
      id: 2,
      name: "Bachitar Singh",
      email: "bachitarsingh@sheltersquare.com",
      phone: "+91 98765 22233",
      joinDate: "Nov 10, 2024",
      inquiries: 1,
      status: "active",
    },
    {
      id: 3,
      name: "Deep Singh",
      email: "deepsingh@sheltersquare.com",
      phone: "+91 98765 33344",
      joinDate: "Nov 8, 2024",
      inquiries: 5,
      status: "active",
    },
    {
      id: 4,
      name: "Fateh Singh",
      email: "fatehsingh@sheltersquare.com",
      phone: "+91 98765 44455", 
      joinDate: "Nov 5, 2024",
      inquiries: 2,
      status: "inactive",
    },
    {
      id: 5,
      name: "Karan Singh",
      email: "karansingh@sheltersqaure.com",
      phone: "+91 98765 55566",
      joinDate: "Oct 28, 2024",
      inquiries: 4,
      status: "active",
    },
  ])

  const [vendors, setVendors] = useState([
    {
      id: 1,
      name: "Ram Singh",
      company: "Premium Properties Co.",
      email: "ramsingh@premiumprops.com",
      phone: "+91 98765 12345",
      joinDate: "Jan 2023",
      properties: 12,
      inquiries: 24,
      status: "active",
    },
    {
      id: 2,
      name: "Hanuman Singh",
      company: "Luxury Estates",
      email: "hanumansingh@luxuryestates.com",
      phone: "+91 98765 23456", // Indian phone number
      joinDate: "Mar 2023",
      properties: 8,
      inquiries: 15,
      status: "active",
    },
    {
      id: 3,
      name: "Taran Singh",
      company: "Urban Properties LLC",
      email: "taransingh@urbanprops.com",
      phone: "+91 98765 34567", // Indian phone number
      joinDate: "Jun 2023",
      properties: 15,
      inquiries: 32,
      status: "active",
    },
    {
      id: 4,
      name: "Jashandeep Singh",
      company: "Coastal Homes",
      email: "jashandeepsingh@coastalhomes.com",
      phone: "+91 98765 45678",
      joinDate: "Aug 2023",
      properties: 5,
      inquiries: 10,
      status: "inactive",
    },
  ])

  const [properties, setProperties] = useState([
    {
      id: 1,
      title: "Luxury Modern Villa",
      vendor: "Ram Singh",
      location: "Patiala",
      price: "₹8,50,00,000",
      beds: 4,
      baths: 3,
      size: 3200,
      status: "active",
      views: 156,
    },
    {
      id: 2,
      title: "Contemporary Penthouse",
      vendor: "Hanuman Singh",
      location: "Mohali",
      price: "₹12,50,00,000",
      beds: 3,
      baths: 2,
      size: 2800,
      status: "active",
      views: 98,
    },
    {
      id: 3,
      title: "Beachfront Paradise",
      vendor: "Karan Singh",
      location: "Rajpura",
      price: "₹9,50,00,000",
      beds: 5,
      baths: 4,
      size: 4100,
      status: "active",
      views: 245,
    },
    {
      id: 4,
      title: "Historic Townhouse",
      vendor: "Hanuman Singh",
      location: "Amritsar",
      price: "₹5,20,00,000",
      beds: 3,
      baths: 2,
      size: 2200,
      status: "inactive",
      views: 67,
    },
    {
      id: 5,
      title: "Smart Home Estate",
      vendor: "Ram Singh",
      location: "Ludhiana",
      price: "₹11,00,00,000",
      beds: 4,
      baths: 3,
      size: 3600,
      status: "active",
      views: 189,
    },
  ])

  const stats = [
    { label: "Total Customers", value: customers.length, icon: Users, color: "from-primary via-secondary to-primary" },
    { label: "Total Vendors", value: vendors.length, icon: Building2, color: "from-primary via-secondary to-primary" },
    { label: "Total Properties", value: properties.length, icon: Home, color: "from-primary via-secondary to-primary" },
    {
      label: "Total Inquiries",
      value: customers.reduce((sum, c) => sum + c.inquiries, 0),
      icon: BarChart3,
      color: "from-primary via-secondary to-primary",
    },
  ]

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredVendors = vendors.filter(
    (v) =>
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.company.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredProperties = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleDeleteCustomer = (id) => setCustomers(customers.filter((c) => c.id !== id))
  const handleDeleteVendor = (id) => setVendors(vendors.filter((v) => v.id !== id))
  const handleDeleteProperty = (id) => setProperties(properties.filter((p) => p.id !== id))

  const toggleCustomerStatus = (id) => {
    setCustomers(
      customers.map((c) => (c.id === id ? { ...c, status: c.status === "active" ? "inactive" : "active" } : c)),
    )
  }

  const toggleVendorStatus = (id) => {
    setVendors(vendors.map((v) => (v.id === id ? { ...v, status: v.status === "active" ? "inactive" : "active" } : v)))
  }

  const togglePropertyStatus = (id) => {
    setProperties(
      properties.map((p) => (p.id === id ? { ...p, status: p.status === "active" ? "inactive" : "active" } : p)),
    )
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted dark:from-background dark:to-card">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-card/80 dark:bg-card/80 backdrop-blur-md border-b border-border shadow-sm">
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
                Admin Portal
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

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "w-64" : "w-20"
          } bg-card border-r border-border transition-all duration-300 sticky top-20 h-[calc(100vh-80px)] overflow-y-auto`}
        >
          <div className="p-6 flex flex-col gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg text-muted-foreground"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <nav className="space-y-2">
              {[
                { id: "overview", label: "Overview", icon: BarChart3 },
                { id: "customers", label: "Customers", icon: Users },
                { id: "vendors", label: "Vendors", icon: Building2 },
                { id: "properties", label: "Properties", icon: Home },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition ${
                      activeTab === item.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon size={20} />
                    {sidebarOpen && <span>{item.label}</span>}
                  </button>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-6 py-12">
          {/* Header */}
          <div className="mb-8 animate-fade-up">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "customers" && "Customer Management"}
              {activeTab === "vendors" && "Vendor Management"}
              {activeTab === "properties" && "Property Management"}
            </h1>
            <p className="text-muted-foreground">Manage and monitor your platform</p>
          </div>

          {/* Stats Grid - Overview Tab */}
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <div
                    key={idx}
                    className={`bg-card rounded-2xl shadow-md p-6 border-l-4 border-primary hover:shadow-lg transition animate-slide-bottom`}
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-muted-foreground text-sm font-semibold">{stat.label}</p>
                      <div className={`p-2 bg-gradient-to-br ${stat.color} rounded-lg`}>
                        <Icon size={20} className="text-white" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                  </div>
                )
              })}
            </div>
          )}

          {/* Search Bar for all tabs except overview */}
          {activeTab !== "overview" && (
            <div className="mb-6">
              <div className="relative">
                <Search size={20} className="absolute left-4 top-3 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-card text-foreground"
                />
              </div>
            </div>
          )}

          {/* Customers Tab */}
          {activeTab === "customers" && (
            <div className="animate-fade-up">
              <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted border-b border-border">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Email</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Phone</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Join Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Inquiries</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredCustomers.map((customer) => (
                        <tr key={customer.id} className="hover:bg-muted transition">
                          <td className="px-6 py-4 text-sm font-semibold text-foreground">{customer.name}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{customer.email}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{customer.phone}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{customer.joinDate}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-primary">{customer.inquiries}</td>
                          <td className="px-6 py-4 text-sm">
                            <button
                              onClick={() => toggleCustomerStatus(customer.id)}
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                customer.status === "active"
                                  ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                                  : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
                              }`}
                            >
                              {customer.status}
                            </button>
                          </td>
                          <td className="px-6 py-4 text-sm flex gap-2">
                            <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition">
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteCustomer(customer.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Vendors Tab */}
          {activeTab === "vendors" && (
            <div className="animate-fade-up">
              <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted border-b border-border">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Company</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Email</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Properties</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Inquiries</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredVendors.map((vendor) => (
                        <tr key={vendor.id} className="hover:bg-muted transition">
                          <td className="px-6 py-4 text-sm font-semibold text-foreground">{vendor.name}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{vendor.company}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{vendor.email}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-primary">{vendor.properties}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-primary">{vendor.inquiries}</td>
                          <td className="px-6 py-4 text-sm">
                            <button
                              onClick={() => toggleVendorStatus(vendor.id)}
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                vendor.status === "active"
                                  ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                                  : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
                              }`}
                            >
                              {vendor.status}
                            </button>
                          </td>
                          <td className="px-6 py-4 text-sm flex gap-2">
                            <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition">
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteVendor(vendor.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Properties Tab */}
          {activeTab === "properties" && (
            <div className="animate-fade-up">
              <div className="bg-card rounded-2xl shadow-md overflow-hidden border border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted border-b border-border">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Title</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Vendor</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Location</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Price</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Beds/Baths</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Views</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredProperties.map((property) => (
                        <tr key={property.id} className="hover:bg-muted transition">
                          <td className="px-6 py-4 text-sm font-semibold text-foreground">{property.title}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{property.vendor}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{property.location}</td>
                          <td className="px-6 py-4 text-sm font-semibold text-primary">{property.price}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">
                            {property.beds}/{property.baths}
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-foreground">{property.views}</td>
                          <td className="px-6 py-4 text-sm">
                            <button
                              onClick={() => togglePropertyStatus(property.id)}
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                property.status === "active"
                                  ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
                                  : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-100"
                              }`}
                            >
                              {property.status}
                            </button>
                          </td>
                          <td className="px-6 py-4 text-sm flex gap-2">
                            <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition">
                              <Eye size={16} />
                            </button>
                            <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition">
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteProperty(property.id)}
                              className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
