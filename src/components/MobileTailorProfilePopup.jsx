"use client"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "./MobileProfilePopup.css" // Assuming this is the base CSS for the popup structure
import MobileEditTailorProfile from "./MobileEditTailorProfile"
import MobileEditPriceDetails from "./MobileEditPriceDetails"
import MobileUploadCatalogue from "./MobileUploadCatalogue"

// Assuming these asset paths are correct for your project
import refer from "../assets/imagess/refertailor.png"
import privacyicn from "../assets/imagess/privacy.png"
import logouticn from "../assets/imagess/logout.png"
import instaicn from "../assets/imagess/insatgramm.png"
import helpicn from "../assets/imagess/help.png"

const API_BASE_URL = "https://dashboard.tailorix.in/api"

const MobileTailorProfilePopup = ({ onClose }) => {
  const [tailorProfile, setTailorProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeSection, setActiveSection] = useState("main") // 'main', 'editProfile', 'editPrice', 'uploadCatalogue'
  const navigate = useNavigate()

  useEffect(() => {
    fetchTailorProfile()
  }, [])

  const fetchTailorProfile = async () => {
    setLoading(true)
    setError(null)
    try {
      const token = localStorage.getItem("token")
      if (!token) {
        setError("Authentication token not found. Please log in.")
        setLoading(false)
        return
      }

      const response = await axios.get(`${API_BASE_URL}/auth/profile`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.data.success) {
        setTailorProfile(response.data.data.user)
      } else {
        setError(response.data.message || "Failed to fetch tailor profile.")
      }
    } catch (err) {
      console.error("Error fetching tailor profile:", err)
      setError(err.response?.data?.message || "Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleSectionClick = (section) => {
    setActiveSection(section)
  }

  const handleBack = () => {
    setActiveSection("main")
    fetchTailorProfile() // Refresh profile data when returning to main view
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/") // Or to home page, depending on your app flow
    onClose()
  }

  // Format address - identical logic to desktop TailorProfilePopup.jsx
  const formatAddress = (address) => {
    if (!address) return "Not provided"
    const parts = []
    if (address.street) parts.push(address.street)
    if (address.landmark) parts.push(address.landmark)
    if (address.city) parts.push(address.city)
    if (address.state) parts.push(address.state)
    if (address.pincode) parts.push(address.pincode)
    return parts.join(", ")
  }

  if (loading) {
    return (
      <div className="mobile-profile-popup-fullscreen mobile-only">
        <div className="mobile-profile-header3">
          <h1 className="mobile-profile-title">My Profile</h1>
        </div>
        <div className="loading-container">
          <div className="mobile-loading-spinner"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mobile-profile-popup-fullscreen mobile-only">
        <div className="mobile-profile-header3">
          <h1 className="mobile-profile-title">My Profile</h1>
        </div>
        <div className="error-container">
          <p>{error}</p>
          <button onClick={fetchTailorProfile} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!tailorProfile) {
    return (
      <div className="mobile-profile-popup-fullscreen mobile-only">
        <div className="mobile-profile-header3">
          <h1 className="mobile-profile-title">My Profile</h1>
        </div>
        <div className="empty-state-container">
          <p>No tailor profile data available.</p>
          <button onClick={fetchTailorProfile} className="retry-button">
            Load Profile
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      {activeSection === "main" && (
        <div className="mobile-profile-popup-fullscreen mobile-only">
          {/* Header */}
          <div className="mobile-profile-header3">
            <button className="mobile-profile-back-btn" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,18 9,12 15,6"></polyline>
              </svg>
            </button>
            <h1 className="mobile-profile-title">My Profile</h1>
            <div className="mobile-profile-header-spacer"></div>
          </div>

          {/* Content */}
          <div className="mobile-profile-content">
            {/* Business Info Section */}
            <div className="mobile-user-info-section">
              <div className="mobile-user-name-row">
                <span className="mobile-user-name">
                  {tailorProfile?.businessName ||
                    `${tailorProfile?.firstName || ""} ${tailorProfile?.lastName || ""} Tailor Shop`}
                  {/* {tailorProfile?.isVerified && (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#e91e63" style={{ marginLeft: "8px" }}>
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )} */}
                </span>
                <button className="mobile-edit-icon" onClick={() => handleSectionClick("editProfile")}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
              </div>

              {/* Rating Stats */}
              <div className="mobile-info-table">
                <div className="mobile-table-row-mp">
                  <div className="mobile-table-cell">
                    <span className="mobile-table-label">Ratings</span>
                    <span className="mobile-table-value">⭐ {tailorProfile?.rating?.average?.toFixed(1) || "4.5"}</span>
                  </div>
                  <div className="mobile-table-cell">
                    <span className="mobile-table-label">Reviews</span>
                    <span className="mobile-table-value">{tailorProfile?.rating?.count || "84"}</span>
                  </div>
                  <div className="mobile-table-cell">
                    <span className="mobile-table-label">Response Rate</span>
                    <span className="mobile-table-value">99%</span>
                  </div>
                </div>
              </div>

              <div className="mobile-contact-info">
                <p>Contact: {tailorProfile?.phone || "Not provided"}</p>
                <p>Email: {tailorProfile?.email || "Not provided"}</p>
                <p>
                  Address:{" "}
                  {tailorProfile?.businessAddress ? formatAddress(tailorProfile.businessAddress) : "Not provided"}
                </p>
              </div>
            </div>

            {/* Add Price Details Section */}
            <div
              className="mobile-body-measurements-section"
              onClick={() => handleSectionClick("editPrice")}
              style={{ cursor: "pointer" }}
            >
              <div className="mobile-measurements-icon">
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#000",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10 10,-4.48 10,-10S17.52,2 12,2zm-2,15l-5,-5 1.41,-1.41L10,14.17l7.59,-7.59L19,8l-9,9z" />
                  </svg>
                </div>
              </div>
              <div className="mobile-measurements-text">
                <h3>Add Price details</h3>
                <p>Upload Price details and services that you offers</p>
              </div>
              <button className="mobile-measurements-edit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>

            {/* Upload Catalogue Section */}
            <div
              className="mobile-body-measurements-section"
              onClick={() => handleSectionClick("uploadCatalogue")}
              style={{ cursor: "pointer" }}
            >
              <div className="mobile-measurements-icon">
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    background: "#000",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" />
                  </svg>
                </div>
              </div>
              <div className="mobile-measurements-text">
                <h3>Upload catalogue</h3>
                <p>Upload catalogue to show your work to the customers</p>
              </div>
              <button className="mobile-measurements-edit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>

            {/* Connect Instagram Section */}
            <div className="mobile-connect-instagram-section">
              <div className="mobile-instagram-icon-placeholder">
                <img src={instaicn || "/placeholder.svg"} alt="insta" />
              </div>
              <div className="mobile-instagram-text">
                <h3>Connect Instagram</h3>
                <p>Connect your instagram to Tailorix and show your style (Coming soon)</p>
              </div>
              <button className="mobile-instagram-edit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>

            {/* Menu Items */}
            <div className="mobile-menu-items-mpp">
              <div className="mobile-menu-item-mpp">
                <div className="mobile-menu-icon-placeholder">
                  <img src={refer || "/placeholder.svg"} alt="refer" />
                </div>
                <span className="mobile-menu-text">Refer a Tailorix</span>
                <svg
                  className="mobile-menu-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
              </div>

              <div className="mobile-menu-item-mpp">
                <div className="mobile-menu-icon-placeholder">
                  <img src={privacyicn || "/placeholder.svg"} alt="privacy" />
                </div>
                <span className="mobile-menu-text">Privacy</span>
                <svg
                  className="mobile-menu-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
              </div>

              <div className="mobile-menu-item-mpp">
                <div className="mobile-menu-icon-placeholder">
                  <img src={helpicn || "/placeholder.svg"} alt="help" />
                </div>
                <span className="mobile-menu-text">Get help</span>
                <svg
                  className="mobile-menu-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
              </div>

              <div className="mobile-menu-item mobile-logout-item" onClick={handleLogout} style={{ cursor: "pointer" }}>
                <div className="mobile-menu-icon-placeholder">
                  <img src={logouticn || "/placeholder.svg"} alt="logout" />
                </div>
                <span className="mobile-menu-text">Log out</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSection === "editProfile" && (
        <MobileEditTailorProfile
          onClose={onClose}
          onBack={handleBack}
          tailorProfile={tailorProfile}
          fetchTailorProfile={fetchTailorProfile}
        />
      )}
      {activeSection === "editPrice" && (
        <MobileEditPriceDetails
          onClose={onClose}
          onBack={handleBack}
          tailorProfile={tailorProfile}
          fetchTailorProfile={fetchTailorProfile}
        />
      )}
      {activeSection === "uploadCatalogue" && (
        <MobileUploadCatalogue
          onClose={onClose}
          onBack={handleBack}
          tailorProfile={tailorProfile}
          fetchTailorProfile={fetchTailorProfile}
        />
      )}
    </>
  )
}

export default MobileTailorProfilePopup
