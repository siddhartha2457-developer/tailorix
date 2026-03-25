
import { useState } from "react"
import "./AdminTailorsPage.css"

const AdminTailorsPage = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)

  const [tailorsData, setTailorsData] = useState([
    // {
    //   id: 1,
    //   name: "Shama Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 42,
    //   rating: 4.9,
    //   reviews: 82,
    //   isActive: true,
    // },
    // {
    //   id: 2,
    //   name: "Ashima Tailor Shop",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 2,
    //   rating: 4.8,
    //   reviews: 70,
    //   isActive: true,
    // },
    // {
    //   id: 3,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isActive: true,
    // },
    // {
    //   id: 4,
    //   name: "Shama Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 42,
    //   rating: 4.9,
    //   reviews: 82,
    //   isActive: true,
    // },
    // {
    //   id: 5,
    //   name: "Ashima Tailor Shop",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 2,
    //   rating: 4.8,
    //   reviews: 70,
    //   isActive: true,
    // },
    // {
    //   id: 6,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isActive: true,
    // },
    // {
    //   id: 7,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isActive: true,
    // },
    // {
    //   id: 8,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isActive: true,
    // },
    // {
    //   id: 9,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isActive: false,
    // },
  ])

  const verifiedTailorsData = [
    // {
    //   id: 1,
    //   name: "Shama Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 42,
    //   rating: 4.9,
    //   reviews: 82,
    //   isVerified: true,
    // },
    // {
    //   id: 2,
    //   name: "Ashima Tailor Shop",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 2,
    //   rating: 4.8,
    //   reviews: 70,
    //   isVerified: true,
    // },
    // {
    //   id: 3,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isVerified: true,
    // },
    // {
    //   id: 4,
    //   name: "Shama Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 42,
    //   rating: 4.9,
    //   reviews: 82,
    //   isVerified: true,
    // },
    // {
    //   id: 5,
    //   name: "Ashima Tailor Shop",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 2,
    //   rating: 4.8,
    //   reviews: 70,
    //   isVerified: true,
    // },
    // {
    //   id: 6,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isVerified: true,
    // },
    // {
    //   id: 7,
    //   name: "Sumit Tailor",
    //   avatar: "/placeholder.svg?height=40&width=40",
    //   vendorId: "#2343",
    //   orders: 12,
    //   rating: 4.2,
    //   reviews: 60,
    //   isVerified: true,
    // },
  ]

  const handleToggleActive = (id) => {
    setTailorsData((prevTailors) =>
      prevTailors.map((tailor) => (tailor.id === id ? { ...tailor, isActive: !tailor.isActive } : tailor)),
    )
  }

  const handleSearch = () => {
    console.log("Searching for:", searchQuery)
    // Handle search logic here
  }

  return (
    <div className="admin-tailors-page-atp">
      {/* Left Sidebar */}
      <div className="admin-sidebar-atp">
        <div className="sidebar-header-atp">
          <div className="logo-container-atp">
            <div className="logo-icon-atp">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="8" cy="8" r="3" fill="white" />
                <circle cx="16" cy="8" r="3" fill="white" />
                <circle cx="8" cy="16" r="3" fill="white" />
                <circle cx="16" cy="16" r="3" fill="white" />
              </svg>
            </div>
            <span className="logo-text-atp">Tailorix</span>
          </div>
        </div>

        <nav className="sidebar-nav-atp">
          <div className="nav-item-atp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>Dashboard</span>
          </div>
          <div className="nav-item-atp active-atp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Tailors</span>
          </div>
          <div className="nav-item-atp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Customers</span>
          </div>
          <div className="nav-item-atp">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>Profile</span>
          </div>
          <div className="nav-item-atp">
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
      <div className="admin-main-atp">
        {/* Top Search Bar */}
        <div className="search-header-atp">
          <div className="search-container-atp">
            <div className="search-input-wrapper-atp">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="search-icon-atp"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="Search, Vendor's Name, ID"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input-atp"
              />
            </div>
            <button className="search-button-atp" onClick={handleSearch}>
              Search
            </button>
          </div>

          <div className="notification-icon-atp" onClick={() => setIsNotificationOpen(!isNotificationOpen)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="notification-badge-atp">19</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="content-grid-atp">
          {/* Left Side - Tailors Table */}
          <div className="tailors-table-section-atp">
            <div className="tailors-table-atp">
              <div className="table-header-atp">
                <span>All Tailors</span>
                <span>Vendor ID</span>
                <span>Orders</span>
                <span>Ratings</span>
                <span>Reviews</span>
                <span>Active Non-active</span>
                <span></span>
              </div>
              <div className="table-body-atp">
                {tailorsData.map((tailor) => (
                  <div key={tailor.id} className="table-row-atp">
                    <div className="user-info-atp">
                      <img src={tailor.avatar || "/placeholder.svg"} alt={tailor.name} className="user-avatar-atp" />
                      <span className="user-name-atp">{tailor.name}</span>
                    </div>
                    <span className="vendor-id-atp">{tailor.vendorId}</span>
                    <span className="orders-atp">{tailor.orders}</span>
                    <span className="rating-atp">{tailor.rating}</span>
                    <span className="reviews-atp">{tailor.reviews}</span>
                    <div className="toggle-container-atp">
                      <label className="toggle-switch-atp">
                        <input
                          type="checkbox"
                          checked={tailor.isActive}
                          onChange={() => handleToggleActive(tailor.id)}
                        />
                        <span className="toggle-slider-atp"></span>
                      </label>
                    </div>
                    <div className="action-icon-atp">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Cards and Verified Tailors */}
          <div className="right-section-atp">
            {/* Verification Requests Card */}
            <div style={{display:"flex"}}>
              
            <div className="verification-card-atp">
              <h3 className="card-title-atp">Verification Requests</h3>
              <div className="card-number-atp">+124</div>
              <div className="card-subtitle-atp">Pending Request for document verifications</div>
            </div>

            {/* Blocked Tailors Card */}
            <div className="blocked-card-atp">
              <h3 className="card-title-atp">Blocked Tailors</h3>
              <div className="card-number-atp">25</div>
              <div className="card-subtitle-atp">Check Blocked Tailors here</div>
            </div>
            </div>

            {/* Verified Tailors Table */}
            <div className="verified-tailors-section-atp">
              <div className="verified-table-header-atp">
                <span>Verified Tailors</span>
                <span>Vendor ID</span>
                <span>Orders</span>
                <span>Ratings</span>
                <span>Reviews</span>
              </div>
              <div className="verified-table-body-atp">
                {verifiedTailorsData.map((tailor) => (
                  <div key={tailor.id} className="verified-table-row-atp">
                    <div className="verified-user-info-atp">
                      <img
                        src={tailor.avatar || "/placeholder.svg"}
                        alt={tailor.name}
                        className="verified-user-avatar-atp"
                      />
                      <span className="verified-user-name-atp">{tailor.name}</span>
                      <div className="verified-badge-atp">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="10" fill="#e91e63" />
                          <path
                            d="M9 12l2 2 4-4"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                    <span className="verified-vendor-id-atp">{tailor.vendorId}</span>
                    <span className="verified-orders-atp">{tailor.orders}</span>
                    <span className="verified-rating-atp">{tailor.rating}</span>
                    <span className="verified-reviews-atp">{tailor.reviews}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminTailorsPage
