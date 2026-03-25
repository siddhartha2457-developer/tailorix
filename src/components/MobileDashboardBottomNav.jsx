import { useState } from "react"
import "./MobileDashboardBottomNav.css"

const MobileDashboardBottomNav = ({
  activeTab: propActiveTab,
  onRequestsClick,
  onHomeClick,
  onProfileClick
}) => {
  const [activeTab, setActiveTab] = useState(propActiveTab || "home")

  const navItems = [
    {
      id: "home",
      label: "DASH",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9,22 9,12 15,12 15,22" />
        </svg>
      ),
    },
    {
      id: "requests",
      label: "Requests",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14,2 14,8 20,8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10,9 9,9 8,9" />
        </svg>
      ),
      // badge: 4,
    },
    {
      id: "profile",
      label: "Profile",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
    },
  ]

  const currentActiveTab = propActiveTab || activeTab

  const handleTabClick = (tabId) => {
    if (tabId === "home" && onHomeClick) {
      onHomeClick()
      setActiveTab(tabId)
      return
    }
    if (tabId === "requests" && onRequestsClick) {
      onRequestsClick()
      return
    }
    if (tabId === "profile" && onProfileClick) {
      onProfileClick()
      setActiveTab(tabId)
      return
    }
    if (!propActiveTab) {
      setActiveTab(tabId)
    }
  }

  return (
    <nav className="mobile-dashboard-bottom-nav-vdm">
      <div className="mobile-dashboard-bottom-nav-container-vdm">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`dashboard-nav-item-vdm ${currentActiveTab === item.id ? "active" : ""}`}
            onClick={() => handleTabClick(item.id)}
            aria-label={item.label}
          >
            <div className="dashboard-indicator-bar-vdm"></div>
            <div className="dashboard-nav-icon-vdm">
              {item.icon}
              {item.badge && <span className="dashboard-nav-badge-vdm">{item.badge}</span>}
            </div>
            <span className="dashboard-nav-label-vdm">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

export default MobileDashboardBottomNav
