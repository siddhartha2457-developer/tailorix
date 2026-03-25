"use client"

import { useState } from "react"
import MobileVendorDashboard from "./MobileVendorDashboard"
import MobileRequestsComponent from "./MobileRequestsComponent"
import MobileDashboardBottomNav from "./MobileDashboardBottomNav"
import "./MobileDashboardWithRequests.css"

const MobileDashboardWithRequests = () => {
  const [activeTab, setActiveTab] = useState("home")
  const [showRequests, setShowRequests] = useState(false)

  const handleRequestsClick = () => {
    setActiveTab("requests")
    setShowRequests(true)
  }

  const handleCloseRequests = () => {
    setActiveTab("home")
    setShowRequests(false)
  }

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    if (tabId !== "requests") {
      setShowRequests(false)
    }
  }

  return (
    <div className="mobile-dashboard-with-requests-vdm">
      {/* Main Content */}
      {showRequests ? <MobileRequestsComponent onClose={handleCloseRequests} /> : <MobileVendorDashboard />}

      {/* Bottom Navigation */}
      <MobileDashboardBottomNav activeTab={activeTab} onRequestsClick={handleRequestsClick} />
    </div>
  )
}

export default MobileDashboardWithRequests
