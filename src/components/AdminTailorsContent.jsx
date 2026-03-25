"use client"

import { useState, useEffect } from "react"
import { useUsersData } from "../hooks/useAdminData"
import "./AdminTailorsPage.css"
import TailorDetailsPopupAdminEdit from "./TailorDetailsPopupAdminEdit" // Import the new component
// import TailorDetailsPopupAdminEdit from "./TailorDetailsPopupAdminEdit"

// Helper function to get main image from work photos - EXACTLY like TailorProfile
// const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
//   console.log("workPhotos:", workPhotos)
//   if (workPhotos && workPhotos.length > 0) {
//     const photoPath = workPhotos[0]
//     console.log("First work photo path:", photoPath)

//     // Clean the path and construct URL - EXACTLY like TailorProfile
//     // Convert backslashes to forward slashes for proper URL construction
//     const cleanPath = photoPath.replace(/^\/+/, "").replace(/\\/g, "/")
//     const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
//     console.log("Constructed URL:", fullUrl)
//     return fullUrl
//   }
//   console.log("Using fallback image:", fallbackImg)
//   return fallbackImg
// }

const getMainImageFromWorkPhotos = (workPhotos, fallbackImg = "/plce.jpg") => {
  if (Array.isArray(workPhotos) && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    if (photoPath) {
      const cleanPath = photoPath.replace(/^\/+/, "").replace(/\\/g, "/")
      return `https://dashboard.tailorix.in/${cleanPath}`
    }
  }
  return fallbackImg
}


const AdminTailorsContent = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState({
    role: "tailor",
    page: 1,
    limit: 10,
    search: "",
  })

  const { data, loading, error, refetch, updateUserStatus } = useUsersData(filters)
  const { users: tailors = [], pagination = {} } = data

  // State for the new tailor details popup
  const [isTailorDetailsPopupOpen, setIsTailorDetailsPopupOpen] = useState(false)
  const [selectedTailor, setSelectedTailor] = useState(null)

  // Separate blocked tailors
  const [blockedTailors, setBlockedTailors] = useState([])

  useEffect(() => {
    // Filter blocked tailors
    const blocked = tailors.filter((tailor) => !tailor.isActive).slice(0, 10) // Show only first 7
    setBlockedTailors(blocked)
  }, [tailors])

  const handleToggleActive = async (tailorId, currentStatus) => {
    const success = await updateUserStatus(tailorId, !currentStatus)
    if (success) {
      console.log("Tailor status updated successfully")
    }
  }

  const handleSearch = () => {
    setFilters((prev) => ({
      ...prev,
      search: searchQuery,
      page: 1,
    }))
  }

  const handlePageChange = (newPage) => {
    setFilters((prev) => ({
      ...prev,
      page: newPage,
    }))
  }

  // Function to open the tailor details popup
  const handleOpenTailorDetails = (tailor) => {
    setSelectedTailor(tailor)
    setIsTailorDetailsPopupOpen(true)
  }

  // Function to close the tailor details popup and refresh data
  const handleCloseTailorDetailsPopup = () => {
    setIsTailorDetailsPopupOpen(false)
    setSelectedTailor(null)
    refetch() // Re-fetch tailors data to reflect any status changes
  }

  // Calculate stats
  const totalTailors = pagination.total || 0
  const activeTailors = tailors.filter((tailor) => tailor.isActive).length
  const blockedTailorsCount = tailors.filter((tailor) => !tailor.isActive).length
  const rejectedVerifications = tailors.filter((tailor) => !tailor.isVerified).length

  if (loading && tailors.length === 0) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <div>Loading tailors data...</div>
      </div>
    )
  }

  return (
    <>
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
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="search-input-atp"
            />
          </div>
          <button className="search-button-atp" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div
          style={{
            background: "#fee",
            color: "#c33",
            padding: "10px 20px",
            margin: "10px 20px",
            borderRadius: "8px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p>Error: {error}</p>
          <button
            onClick={refetch}
            style={{
              background: "#e91e63",
              color: "white",
              border: "none",
              padding: "5px 15px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="content-grid-atp">
        {/* Left Side - All Requests Table */}
        <div className="tailors-table-section-atp">
          <div className="tailors-table-atp">
            <div className="table-header-atp">
              <span>All Requests</span>
              <span>Vendor ID</span>
              <span>Total Orders</span>
              <span>Total Earnings</span>
              <span>Plan</span>
              <span>Active Non-active</span>
              <span></span>
            </div>
            <div className="table-body-atp">
              {tailors.map((tailor) => (
                <div key={tailor._id} className="table-row-atp">
                  <div className="user-info-atp">
                    <img
                      src={
                        getMainImageFromWorkPhotos(tailor.workPhotos, "/plce.jpg") ||
                        "/plce.jpg" ||
                        "/plce.jpg" ||
                        "/plce.jpg"
                      }
                      alt={tailor.firstName}
                      className="user-avatar-atp"
                      crossOrigin="anonymous"
                      onError={(e) => {
                        console.error("Image failed to load:", e.target.src)
                        console.log("Trying fallback image...")
                        e.target.src = "/plce.jpg"
                      }}
                    />
                    <span className="user-name-atp">
                      {tailor.businessName || `${tailor.firstName} ${tailor.lastName}`}
                    </span>
                  </div>
                  <span className="vendor-id-atp">#{tailor._id.slice(-4)}</span>
                  <span className="orders-atp">{tailor.totalOrders || 0}</span>
                  <span className="rating-atp">{tailor.totalEarnings || 0}</span>
                  <span className="reviews-atp">{tailor.subscription.planName || "Free"}</span>
                  <div className="toggle-container-atp">
                    <label className="toggle-switch-atp">
                      <input
                        type="checkbox"
                        checked={tailor.isActive}
                        onChange={() => handleToggleActive(tailor._id, tailor.isActive)}
                      />
                      <span className="toggle-slider-atp"></span>
                    </label>
                  </div>
                  <div className="action-icon-atp" onClick={() => handleOpenTailorDetails(tailor)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                  </div>
                </div>
              ))}
              {tailors.length === 0 && !loading && (
                <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>No tailors found</div>
              )}
            </div>
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div
              style={{
                padding: "20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <button
                onClick={() => handlePageChange(pagination.current - 1)}
                disabled={pagination.current === 1}
                style={{
                  padding: "8px 16px",
                  border: "1px solid #ddd",
                  borderRadius: "5px",
                  cursor: pagination.current === 1 ? "not-allowed" : "pointer",
                  opacity: pagination.current === 1 ? 0.5 : 1,
                }}
              >
                Previous
              </button>
              <span>
                Page {pagination.current} of {pagination.pages}
              </span>
              <button
                onClick={() => handlePageChange(pagination.current + 1)}
                disabled={pagination.current === pagination.pages}
                style={{
                  padding: "8px 16px",
                  border: "1px solid #ddd",
                  borderRadius: "5px",
                  cursor: pagination.current === pagination.pages ? "not-allowed" : "pointer",
                  opacity: pagination.current === pagination.pages ? 0.5 : 1,
                }}
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* Right Side - Cards and Blocked Tailors */}
        <div className="right-section-atp">
          {/* Rejected Verifications Card */}
          <div className="verification-card-atp">
            <h3 className="card-title-atp">Rejected Verifications</h3>
            <div className="card-number-atp">{rejectedVerifications}</div>
            <div className="card-subtitle-atp">Pending Request for document verifications</div>
          </div>

          {/* Blocked Tailors Card */}
          <div className="blocked-card-atp">
            <h3 className="card-title-atp">Blocked Tailors</h3>
            <div className="card-number-atp">{blockedTailorsCount}</div>
            <div className="card-subtitle-atp">Check Blocked Tailors here</div>
          </div>

          {/* Blocked Tailors List */}
          <div className="blocked-tailors-section-atp">
            <div className="blocked-section-header-atp">
              <h3>Blocked</h3>
            </div>
            <div className="blocked-tailors-list-atp">
              {blockedTailors.map((tailor) => (
                <div key={tailor._id} className="blocked-tailor-item-atp">
                  <div className="blocked-tailor-info-atp">
                    {/* <img
                      src={
                        getMainImageFromWorkPhotos(tailor.workPhotos, "/placeholder.svg?height=40&width=40") ||
                        "/placeholder.svg?height=40&width=40" ||
                        "/placeholder.svg" ||
                        "/placeholder.svg"
                      }
                      alt={tailor.firstName}
                      className="blocked-tailor-avatar-atp"
                      crossOrigin="anonymous"
                      onError={(e) => {
                        console.error("Blocked tailor image failed to load:", e.target.src)
                        e.target.src = "/placeholder.svg?height=40&width=40"
                      }}
                    /> */}

                    <img
  src={getMainImageFromWorkPhotos(tailor.workPhotos)}
  alt={tailor.firstName}
  className="user-avatar-atp"
  crossOrigin="anonymous"
  onError={(e) => {
    console.error("Image failed to load:", e.target.src)
    e.target.src = "/plce.jpg"
  }}
/>

                    <span className="blocked-tailor-name-atp">
                      {tailor.businessName || `${tailor.firstName} ${tailor.lastName}`}
                    </span>
                  </div>
                  <span className="blocked-tailor-id-atp">#{tailor._id.slice(-4)}</span>
                  <div className="blocked-toggle-container-atp">
                    <label className="blocked-toggle-switch-atp">
                      <input
                        type="checkbox"
                        checked={tailor.isActive}
                        onChange={() => handleToggleActive(tailor._id, tailor.isActive)}
                      />
                      <span className="blocked-toggle-slider-atp"></span>
                    </label>
                  </div>
                  <div className="blocked-action-icon-atp">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                  </div>
                </div>
              ))}
              {blockedTailors.length === 0 && (
                <div style={{ padding: "20px", textAlign: "center", color: "#666" }}>No blocked tailors</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tailor Details Popup */}
      {isTailorDetailsPopupOpen && selectedTailor && (
        <TailorDetailsPopupAdminEdit
          isOpen={isTailorDetailsPopupOpen}
          onClose={handleCloseTailorDetailsPopup}
          tailorData={selectedTailor}
          onUpdateStatus={updateUserStatus} // Pass the updateUserStatus function
        />
      )}
    </>
  )
}

export default AdminTailorsContent
