"use client"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./MobileProfilePopupNew.css" // Changed to new CSS file
import measurements from "../assets/imagess/body-measure.png"
import privacyicn from "../assets/imagess/privacy.png"
import logouticn from "../assets/imagess/logout.png"
import instaicn from "../assets/imagess/insatgramm.png"
import helpicn from "../assets/imagess/help.png"
import refer from "../assets/imagess/refertailor.png"
import becometailorix from "../assets/imagess/becometailorix.png"

// Import components
import MobileEditProfile from "./MobileEditProfile" // Import MobileEditProfile
import MobileMeasurement from "./MobileMeasurement" // Import MobileMeasurement
import MobileMeasurementPopup from "./MobileMeasurementPopup" // <-- Import the popup

const MobileProfilePopup = ({ onClose }) => {
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showMeasurements, setShowMeasurements] = useState(false)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showMeasurementPopup, setShowMeasurementPopup] = useState(false)
  const navigate = useNavigate()

  // API base URL - consistent with other components
  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  useEffect(() => {
    fetchUserProfile()
  }, [])

  // Fetch user profile - identical logic to ProfilePopup.jsx
  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      if (!token) {
        console.log("No token found, user is not logged in.")
        setIsLoggedIn(false)
        return // Exit early if no token
      }

      const response = await fetch(`${API_BASE_URL}/auth/profile`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        console.log("Mobile user profile fetched:", data)
        setUserProfile(data.data.user)
        setIsLoggedIn(true)
      } else {
        console.error("Failed to fetch mobile user profile, response not OK:", response.status)
        // If token is invalid or expired, treat as not logged in
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        setIsLoggedIn(false)
      }
    } catch (error) {
      console.error("Error fetching mobile user profile:", error)
      setIsLoggedIn(false) // Assume not logged in on network error
    } finally {
      setLoading(false)
    }
  }

  const handleEditClick = () => {
    setShowEditProfile(true)
  }

  const handleCloseEdit = () => {
    setShowEditProfile(false)
    fetchUserProfile() // Re-fetch profile after edit to update displayed info
  }

  const handleMeasurementsClick = () => {
    setShowMeasurementPopup(true)
  }

  const handleCloseMeasurementPopup = () => {
    setShowMeasurementPopup(false)
  }

  const handleBackFromMeasurementPopup = () => {
    setShowMeasurementPopup(false)
  }

  const handleBecomeTailorix = () => {
    if (userProfile?.role === "tailor") {
      navigate("/sub") // Navigate to dashboard if user is already a tailor
      onClose()
    } else {
      navigate("/vendor") // Navigate to vendor registration if user is not a tailor
      onClose()
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/") // Or to home page, depending on your app flow
    onClose()
  }

  const handleReferClick = () => {
    navigate("/vendor")
    onClose()
  }
  const handlePrivacyClick = () => {
    navigate("/privacy")
    onClose()
  }
  const handleHelpClick = () => {
    navigate("/contact")
    onClose()
  }

  // Format address - identical logic to ProfilePopup.jsx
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

  // If not logged in and not loading, show the EmailVerificationModal (assuming it's a separate component)
  if (!isLoggedIn && !loading) {
    // return <EmailVerificationModal isOpen={true} onClose={onClose} />
    // Placeholder for EmailVerificationModal if not provided
    return (
      <div className="mobile-profile-popup-fullscreen-mpp">
        <div className="mobile-profile-header3-mpp">
          <h1 className="mobile-profile-title-mpp">My Profile</h1>
        </div>
        <div
          className="mobile-profile-content-mpp"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔒</div>
          <h3>Login Required</h3>
          <p>Please login to view your profile.</p>
          <button className="mobile-profile-log-btn-mpp" onClick={() => navigate("/login")}>
            Login Now
          </button>
        </div>
      </div>
    )
  }

  // Show loading state while fetching profile - consistent with other components
  if (loading) {
    return (
      <div className="mobile-profile-popup-fullscreen-mpp mobile-only">
        <div className="mobile-profile-header3-mpp">
          <h1 className="mobile-profile-title-mpp">My Profile</h1>
        </div>
        <div
          className="mobile-profile-content-mpp"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
          }}
        >
          <div
            className="mobile-loading-spinner-mpp"
            style={{
              width: "40px",
              height: "40px",
              border: "3px solid #f3f3f3",
              borderTop: "3px solid #e91e63",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
              marginBottom: "16px",
            }}
          ></div>
          <p>Loading profile...</p>
        </div>
      </div>
    )
  }

  // Render MobileMeasurementPopup when showMeasurementPopup is true
  if (showMeasurementPopup) {
    return (
      <MobileMeasurementPopup
        onClose={handleCloseMeasurementPopup}
        onBack={handleBackFromMeasurementPopup}
        gender={userProfile?.gender || "Male"}
      />
    )
  }

  if (showEditProfile) {
    return (
      <MobileEditProfile
        onClose={handleCloseEdit}
        onBack={() => setShowEditProfile(false)}
        userProfile={userProfile}
        fetchUserProfile={fetchUserProfile}
      />
    )
  }

  // Main Profile Popup content
  return (
    <div className="mobile-profile-popup-fullscreen-mpp mobile-only">
      {/* Header */}
      <div className="mobile-profile-header3-mpp">
        <button className="mobile-profile-back-btn-mpp" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6"></polyline>
          </svg>
        </button>
        <h1 className="mobile-profile-title-mpp">My Profile</h1>
        <button className="mobile-profile-notification-btn-mpp">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="mobile-profile-content-mpp">
        {/* User Info Section */}
        <div className="mobile-user-info-section-mpp">
          <div className="mobile-user-name-row-mpp">
            <span className="mobile-user-name-mpp">
              {userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : "User Name"}
            </span>
            {userProfile?.role === "customer" && (
              <button className="mobile-edit-icon-mpp" onClick={handleEditClick}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            )}
          </div>
          <div className="mobile-contact-info-mpp">
            <p>Contact: {userProfile?.phone || "Not provided"}</p>
            <p>Email: {userProfile?.email || "Not provided"}</p>
            <p>
              Address:{" "}
              {userProfile?.businessAddress
                ? formatAddress(userProfile.businessAddress)
                : userProfile?.address
                  ? formatAddress(userProfile.address)
                  : "Not provided"}
            </p>
          </div>
        </div>

        {/* Age Gender Body Type Table */}
        <div className="mobile-info-table-mpp">
          <div className="mobile-table-row-mpp">
            <div className="mobile-table-cell-mpp">
              <span className="mobile-table-label-mpp">Age</span>
              <span className="mobile-table-value-mpp">{userProfile?.age || "30"}</span>
            </div>
            <div className="mobile-table-cell-mpp">
              <span className="mobile-table-label-mpp">Gender</span>
              <span className="mobile-table-value-mpp">{userProfile?.gender || "Male"}</span>
            </div>
            <div className="mobile-table-cell-mpp">
              <span className="mobile-table-label-mpp">Body type</span>
              <span className="mobile-table-value-mpp">{userProfile?.bodyType || "Skinny"}</span>
            </div>
          </div>
        </div>

        {/* Become a Tailorix / Dashboard Section */}
        <div
          className="mobile-become-tailorix-section-mpp"
          onClick={handleBecomeTailorix}
          style={{ cursor: "pointer" }}
        >
          <div className="mobile-tailorix-icon-mpp">
            <img src={becometailorix || "/placeholder.svg"} alt="becometailorix" />
          </div>
          <div className="mobile-tailorix-text-mpp">
            <h3>{userProfile?.role === "tailor" ? "Dashboard" : "Become a Tailorix"}</h3>
            <p>
              {userProfile?.role === "tailor"
                ? "Access your tailor dashboard and manage orders."
                : "Join Tailorix and earn extra income."}
            </p>
          </div>
        </div>

        {/* Body Measurements Section - Updated to use MobileMeasurement */}
        <div className="mobile-body-measurements-section-mpp">
          <div className="mobile-measurements-icon-mpp">
            <img src={measurements || "/placeholder.svg"} alt="measurement" />
          </div>
          <div className="mobile-measurements-text-mpp">
            <h3>Add Measurements</h3>
            <p>Save your body measurements</p>
          </div>
          <button className="mobile-measurements-edit-mpp" onClick={handleMeasurementsClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>

        {/* Connect Instagram Section */}
        <div className="mobile-connect-instagram-section-mpp">
          <div className="mobile-instagram-icon-placeholder-mpp">
            <img src={instaicn || "/placeholder.svg"} alt="insta" />
          </div>
          <div className="mobile-instagram-text-mpp">
            <h3>Connect Instagram</h3>
            <p>Coming Soon</p>
          </div>
          <button className="mobile-instagram-edit-mpp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>

        {/* Menu Items */}
        <div className="mobile-menu-items-mpp">
          <div className="mobile-menu-item-mpp" onClick={handleReferClick} style={{ cursor: "pointer" }}>
            <div className="mobile-menu-icon-placeholder-mpp">
              <img src={refer || "/placeholder.svg"} alt="refer" />
            </div>
            <span className="mobile-menu-text-mpp">Refer a Tailorix</span>
            <svg
              className="mobile-menu-arrow-mpp"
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

          <div className="mobile-menu-item-mpp" onClick={handlePrivacyClick} style={{ cursor: "pointer" }}>
            <div className="mobile-menu-icon-placeholder-mpp">
              <img src={privacyicn || "/placeholder.svg"} alt="privacy" />
            </div>
            <span className="mobile-menu-text-mpp">Privacy</span>
            <svg
              className="mobile-menu-arrow-mpp"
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

          <div className="mobile-menu-item-mpp" onClick={handleHelpClick} style={{ cursor: "pointer" }}>
            <div className="mobile-menu-icon-placeholder-mpp">
              <img src={helpicn || "/placeholder.svg"} alt="help" />
            </div>
            <span className="mobile-menu-text-mpp">Get help</span>
            <svg
              className="mobile-menu-arrow-mpp"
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

          <div
            className="mobile-menu-item-mpp mobile-logout-item-mpp"
            onClick={handleLogout}
            style={{ cursor: "pointer" }}
          >
            <div className="mobile-menu-icon-placeholder-mpp">
              <img src={logouticn || "/placeholder.svg"} alt="logout" />
            </div>
            <span className="mobile-menu-text-mpp">Log out</span>
          </div>
        </div>
      </div>
      {/* <MobileBottomNav /> */}
    </div>
  )
}

export default MobileProfilePopup
