"use client"

import SubscriptionPlanManagement from "./SubscriptionPlanManagement"
import "./AdminProfilePage.css"
import { User, Mail, Phone, MapPin } from "lucide-react"

// No need to fetch admin profile from backend for now
const AdminProfilePage = () => {
  const adminProfile = {
    firstName: "Siddhartha",
    lastName: "Kulshreshtha",
    email: "admin@tailorix.com",
    phone: "9876543210",
    address: {
      street: "123 Admin Street",
      landmark: "Near City Mall",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
    },
  }

  const formatAddress = (address) => {
    if (!address) return "N/A"
    const parts = []
    if (address.street) parts.push(address.street)
    if (address.landmark) parts.push(address.landmark)
    if (address.city) parts.push(address.city)
    if (address.state) parts.push(address.state)
    if (address.pincode) parts.push(address.pincode)
    return parts.filter(Boolean).join(", ")
  }

  return (
    <div className="admin-profile-page-app">
      <h2 className="app-title">Admin Profile</h2>

      {/* Personal Info */}
      <div className="app-section">
        <h3 className="app-section-title">Personal Information</h3>
        <div className="app-info-grid">
          <div className="app-info-card">
            <User size={20} className="text-gray-500" />
            <span className="app-info-label">Name</span>
            <span className="app-info-value">
              {adminProfile.firstName} {adminProfile.lastName}
            </span>
          </div>
          <div className="app-info-card">
            <Mail size={20} className="text-gray-500" />
            <span className="app-info-label">Email</span>
            <span className="app-info-value">{adminProfile.email}</span>
          </div>
          <div className="app-info-card">
            <Phone size={20} className="text-gray-500" />
            <span className="app-info-label">Phone</span>
            <span className="app-info-value">{adminProfile.phone || "N/A"}</span>
          </div>
          <div className="app-info-card">
            <MapPin size={20} className="text-gray-500" />
            <span className="app-info-label">Address</span>
            <span className="app-info-value">{formatAddress(adminProfile.address)}</span>
          </div>
        </div>
      </div>

      {/* Subscription Plan Management Section (live backend) */}
      <div className="app-section">
        <h3 className="app-section-title">Subscription Plan Management</h3>
        <SubscriptionPlanManagement />
      </div>
    </div>
  )
}

export default AdminProfilePage
