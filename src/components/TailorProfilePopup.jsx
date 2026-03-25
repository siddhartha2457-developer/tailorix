"use client"
import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import "./TailorProfilePopup.css"
import EditTailorProfile from "./EditTailorProfile"
import EditPriceDetails from "./EditPriceDetails"
import UploadCatalogue from "./UploadCatalogue"

// Helper function to get main image from work photos
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    const cleanPath = photoPath.replace(/^\/+/, "")
    return `https://dashboard.tailorix.in/${cleanPath}`
  }
  return fallbackImg
}

const TailorProfilePopup = ({ onClose }) => {
  const [tailorProfile, setTailorProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showEditPriceDetails, setShowEditPriceDetails] = useState(false)
  const [showUploadCatalogue, setShowUploadCatalogue] = useState(false)

  useEffect(() => {
    fetchTailorProfile()
  }, [])

  const fetchTailorProfile = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      if (!token) {
        console.log("No token found")
        setLoading(false)
        return
      }

      const response = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        console.log("Tailor profile fetched:", data)
        setTailorProfile(data.data.user)
      } else {
        console.error("Failed to fetch tailor profile")
      }
    } catch (error) {
      console.error("Error fetching tailor profile:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
    onClose()
  }

  const formatAddress = (address) => {
    if (!address) return "Address not provided"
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
      <div className="profile-popup-overlay" onClick={onClose}>
        <div className="profile-popup-exact" onClick={(e) => e.stopPropagation()}>
          <div className="profile-popup-header">
            <h2>My Profile</h2>
          </div>
          <div className="loading-container" style={{ padding: "40px", textAlign: "center" }}>
            <div className="loading-spinner"></div>
            <p>Loading profile...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-popup-overlay" onClick={onClose}>
      <div className="profile-popup-exact" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="profile-popup-header">
          <h2>My Profile</h2>
        </div>

        {/* Business Info Section */}
        <div className="user-info-section">
          <div className="user-name-row">
            <span className="user-name">
              {tailorProfile?.businessName ||
                `${tailorProfile?.firstName || ""} ${tailorProfile?.lastName || ""} Tailor Shop`}
              {/* <svg width="20" height="20" viewBox="0 0 24 24" fill="#e91e63" style={{ marginLeft: "8px" }}>
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg> */}
            </span>
            <button className="edit-icon" onClick={() => setShowEditProfile(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button>
          </div>

          {/* Rating Stats */}
          <div className="rating-stats">
            <div className="stat-item">
              <span>⭐ {tailorProfile?.rating?.average?.toFixed(1) || "4.5"} Ratings</span>
              <span>⭐ {tailorProfile?.rating?.count || "84"} Reviews</span>
            </div>
            <div className="stat-item">
              <span>⭐ 99% Response rate</span>
            </div>
          </div>

          <div className="contact-info">
            <p>Contact: {tailorProfile?.phone || "Not provided"}</p>
            <p>Email: {tailorProfile?.email || "Not provided"}</p>
            <p>
              Address: {tailorProfile?.businessAddress ? formatAddress(tailorProfile.businessAddress) : "Not provided"}
            </p>
          </div>
        </div>

        {/* Add Price Details Section */}
        <div className="body-measurements-section" onClick={() => setShowEditPriceDetails(true)} style={{ cursor: "pointer" }}>
          <div className="measurements-icon">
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
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
          </div>
          <div className="measurements-text">
            <h3>Add Price details</h3>
            <p>Upload Price details and services that you offers</p>
          </div>
          <button className="measurements-edit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>

        {/* Upload Catalogue Section */}
        <div className="body-measurements-section" onClick={() => setShowUploadCatalogue(true)} style={{ cursor: "pointer" }}>
          <div className="measurements-icon">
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
          <div className="measurements-text">
            <h3>Upload catalogue</h3>
            <p>Upload catalogue to show your work to the customers</p>
          </div>
          <button className="measurements-edit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>

        {/* Connect Instagram Section */}
        <div className="connect-instagram-section">
          <div className="instagram-icon-placeholder">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#E4405F">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </div>
          <div className="instagram-text">
            <h3>Connect Instagram</h3>
            <p>Connect your instagram to Tailorix and show your style (Coming soon)</p>
          </div>
          <button className="instagram-edit">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <div className="menu-items">
          <Link to="/price" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="menu-item">
              <div className="menu-icon-placeholder">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#666">
                  <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2.996 2.996 0 0 0 17.06 6c-.8 0-1.54.5-1.85 1.26l-1.92 5.77c-.24.74.16 1.54.9 1.78.74.24 1.54-.16 1.78-.9L17.6 10H18v12h2zM12.5 11.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5S11 9.17 11 10s.67 1.5 1.5 1.5zM5.5 6c1.11 0 2-.89 2-2s-.89-2-2-2-2 .89-2 2 .89 2 2 2zm2.5 16v-7H6V9.5c0-.28-.22-.5-.5-.5s-.5.22-.5.5V15H3v7h5z" />
                </svg>
              </div>
              <span className="menu-text">Refer a Tailorix</span>
              <svg className="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9,18 15,12 9,6"></polyline>
              </svg>
            </div>
          </Link>
          <Link to="/privacy" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="menu-item">
              <div className="menu-icon-placeholder">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#666">
                  <path d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,7C13.4,7 14.8,8.6 14.8,10V11H16V16H8V11H9.2V10C9.2,8.6 10.6,7 12,7M12,8.2C11.2,8.2 10.4,8.7 10.4,10V11H13.6V10C13.6,8.7 12.8,8.2 12,8.2Z" />
                </svg>
              </div>
              <span className="menu-text">Privacy</span>
              <svg className="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9,18 15,12 9,6"></polyline>
              </svg>
            </div>
          </Link>
          <Link to="/contact" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="menu-item">
              <div className="menu-icon-placeholder">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#666">
                  <path d="M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" />
                </svg>
              </div>
              <span className="menu-text">Get help</span>
              <svg className="menu-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9,18 15,12 9,6"></polyline>
              </svg>
            </div>
          </Link>
          <div className="menu-item logout-item" onClick={handleLogout} style={{ cursor: "pointer" }}>
            <div className="menu-icon-placeholder">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#666">
                <path d="M16,17V14H9V10H16V7L21,12L16,17M14,2A2,2 0 0,1 16,4V6H14V4H5V20H14V18H16V20A2,2 0 0,1 14,22H5A2,2 0 0,1 3,20V4A2,2 0 0,1 5,2H14Z" />
              </svg>
            </div>
            <span className="menu-text">Log out</span>
          </div>
        </div>
        {showEditProfile && (
          <EditTailorProfile 
            onClose={() => setShowEditProfile(false)} 
            onBack={() => setShowEditProfile(false)} 
          />
        )}
        {showEditPriceDetails && (
          <EditPriceDetails 
            onClose={() => setShowEditPriceDetails(false)} 
            onBack={() => setShowEditPriceDetails(false)} 
          />
        )}
        {showUploadCatalogue && (
          <UploadCatalogue 
            onClose={() => setShowUploadCatalogue(false)} 
            onBack={() => setShowUploadCatalogue(false)} 
          />
        )}
      </div>
    </div>
  )
}

export default TailorProfilePopup