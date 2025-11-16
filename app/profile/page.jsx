"use client"

import { useState } from "react"
import Link from "next/link"
import { User, Mail, Phone, MapPin, Save, X, ChevronLeft } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    firstName: "Harry",
    lastName: "Bansal",
    email: "harry@sheltersquare.com",
    phone: "+91 1234567890",
    city: "New Delhi",
    state: "Delhi",
    preferences: {
      budget: "₹1,00,00,000 - ₹1,50,00,000",
      propertyType: "Modern Homes",
      bedrooms: "3-4 Bedrooms",
      notifications: true,
    },
  })

  const [tempData, setTempData] = useState(profileData)

  const handleEdit = () => {
    setIsEditing(true)
    setTempData(profileData)
  }

  const handleSave = () => {
    setProfileData(tempData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  const handleChange = (field, value) => {
    setTempData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePreferenceChange = (field, value) => {
    setTempData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [field]: value,
      },
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-black dark:to-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-black shadow-sm border-b dark:border-yellow-900">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SS</span>
            </div>
            <h1 className="text-2xl font-bold text-amber-900">Shelter Square</h1>
          </Link>
          <Link href="/dashboard" className="flex items-center gap-2 text-gray-700 hover:text-amber-600 font-medium">
            <ChevronLeft size={20} />
            Back
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Profile Settings</h1>
            <p className="text-gray-600">Manage your account information and preferences</p>
          </div>
          {!isEditing ? (
            <button
              onClick={handleEdit}
              className="px-6 py-2 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition"
            >
              Edit Profile
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-amber-600 text-white font-semibold rounded-lg hover:bg-amber-700 transition flex items-center gap-2"
              >
                <Save size={18} />
                Save Changes
              </button>
              <button
                onClick={handleCancel}
                className="px-6 py-2 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition flex items-center gap-2"
              >
                <X size={18} />
                Cancel
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-xl shadow-md p-8 dark:bg-gray-800">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 dark:text-white">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={tempData.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold dark:text-white">{profileData.firstName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={tempData.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold dark:text-white">{profileData.lastName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">Email</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={tempData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold flex items-center gap-2 dark:text-white">
                      <Mail size={18} className="text-amber-600 dark:text-white" />
                      {profileData.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">Phone</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={tempData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold flex items-center gap-2 dark:text-white">
                      <Phone size={18} className="text-amber-600 dark:text-white" />
                      {profileData.phone}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">City</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={tempData.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold dark:text-white">{profileData.city}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">State</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={tempData.state}
                      onChange={(e) => handleChange("state", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold flex items-center gap-2 dark:text-white">
                      <MapPin size={18} className="text-amber-600 dark:text-white" />
                      {profileData.state}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Search Preferences */}
            <div className="bg-white rounded-xl shadow-md p-8 dark:bg-gray-800">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 dark:text-white">Search Preferences</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">Budget Range</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={tempData.preferences.budget}
                      onChange={(e) => handlePreferenceChange("budget", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold dark:text-white">{tempData.preferences.budget}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">
                    Property Type
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={tempData.preferences.propertyType}
                      onChange={(e) => handlePreferenceChange("propertyType", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold dark:text-white">{tempData.preferences.propertyType}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 dark:text-white">Bedrooms</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={tempData.preferences.bedrooms}
                      onChange={(e) => handlePreferenceChange("bedrooms", e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 dark:bg-gray-700 dark:text-white"
                    />
                  ) : (
                    <p className="text-gray-900 font-semibold dark:text-white">{tempData.preferences.bedrooms}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 pt-4">
                  <input
                    type="checkbox"
                    id="notifications"
                    checked={isEditing ? tempData.preferences.notifications : profileData.preferences.notifications}
                    onChange={(e) => handlePreferenceChange("notifications", e.target.checked)}
                    disabled={!isEditing}
                    className="w-4 h-4 rounded accent-amber-600 dark:accent-white"
                  />
                  <label htmlFor="notifications" className="text-gray-700 font-medium dark:text-white">
                    Receive email notifications for matching properties
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Status */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6 border border-amber-200 dark:bg-gradient-to-br dark:from-yellow-900 dark:to-yellow-700 dark:border-yellow-900">
              <h3 className="text-xl font-bold text-amber-900 mb-4 flex items-center gap-2 dark:text-white">
                <User size={24} className="dark:text-white" />
                Account Status
              </h3>
              <div className="space-y-3 text-amber-900 dark:text-white">
                <div className="flex items-center justify-between">
                  <span>Status</span>
                  <span className="font-semibold">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Member Since</span>
                  <span className="font-semibold">Jan 2024</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Account Type</span>
                  <span className="font-semibold">Premium</span>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 rounded-xl p-6 border border-red-200 dark:bg-red-900 dark:border-red-700">
              <h3 className="text-lg font-bold text-red-900 mb-4 dark:text-white">Danger Zone</h3>
              <button className="w-full px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition dark:bg-red-700 dark:hover:bg-red-800">
                Delete Account
              </button>
              <p className="text-red-700 text-sm mt-3 dark:text-white">
                Deleting your account is permanent and cannot be undone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
