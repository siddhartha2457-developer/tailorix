"use client"

import { useState } from "react"
import "./AdminDashboard.css"
import AdminDashboardContent from "./AdminDashboardContent"
import AdminTailorsContent from "./AdminTailorsContent"
import AdminCustomersContent from "./AdminCustomersContent"
import AdminContactContent from "./AdminContactContent"
import NotificationPopup from "./NotificationPopup"
import { Link } from "react-router-dom"
import SubsPriceChange from "./SubsPriceChange"

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboardContent />
      case "tailors":
        return <AdminTailorsContent />
      case "customers":
        return <AdminCustomersContent />
      case "contact":
        return <AdminContactContent />
      case "profile":
        return <SubsPriceChange />
      default:
        return <AdminDashboardContent />
    }
  }

  return (
    <div className="admin-dashboard">
      {/* Left Sidebar */}
      <div className="admin-sidebar">
        <div className="sidebar-header">
          <Link to="/" className="logo-container" style={{ textDecoration: "none" }}>
            <div className="logo-icon">
              <img
                src="/pinklogo.png" // Replace with your actual image path
                alt="Tailorix Logo"
                style={{ width: "32px", height: "32px", objectFit: "contain" }}
              />
            </div>
            <span className="logo-text">Tailorix</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <div
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>Dashboard</span>
          </div>
          <div
            className={`nav-item ${activeTab === "tailors" ? "active" : ""}`}
            onClick={() => setActiveTab("tailors")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Tailors</span>
          </div>
          <div
            className={`nav-item ${activeTab === "customers" ? "active" : ""}`}
            onClick={() => setActiveTab("customers")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Customers</span>
          </div>
          <div
            className={`nav-item ${activeTab === "contact" ? "active" : ""}`}
            onClick={() => setActiveTab("contact")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span>Contact</span>
          </div>
          <div
            className={`nav-item ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Pricing</span>
          </div>
          <div className="nav-item" onClick={() => console.log("Logout")}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16,17 21,12 16,7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Log out</span>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        {/* Notification Icon - Fixed Position */}
        <div className="notification-container">
          <div className="notification-icon" onClick={() => setIsNotificationOpen(!isNotificationOpen)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {/* <span className="notification-badge"></span> */}
          </div>
        </div>

        {/* Dynamic Content */}
        {renderContent()}
      </div>

      {/* Notification Popup */}
      {isNotificationOpen && (
        <NotificationPopup isOpen={isNotificationOpen} onClose={() => setIsNotificationOpen(false)} />
      )}
    </div>
  )
}

export default AdminDashboard
