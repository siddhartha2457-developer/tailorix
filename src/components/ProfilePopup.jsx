"use client"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./ProfilePopup.css"
import measurements from "../assets/imagess/body-measure.png"
import privacyicn from "../assets/imagess/privacy.png"
import logouticn from "../assets/imagess/logout.png"
import instaicn from "../assets/imagess/insatgramm.png"
import helpicn from "../assets/imagess/help.png"
import refer from "../assets/imagess/refertailor.png"
import EditProfile from "./EditProfile"
import MobileEditProfile from "./MobileEditProfile"
import MeasurementPopup from "./MeasurementPopup"
import EmailVerificationModal from "./EmailVerificationModal" // Import the EmailVerificationModal

const ProfilePopup = ({ onClose }) => {
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showMeasurements, setShowMeasurements] = useState(false)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // New state to track login status
  const navigate = useNavigate()

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")
      if (!token) {
        console.log("No token found, user is not logged in.")
        setIsLoggedIn(false) // Set login status to false
        return // Exit early if no token
      }

      const response = await fetch("https://dashboard.tailorix.in/api/auth/profile", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        console.log("User profile fetched:", data)
        setUserProfile(data.data.user)
        setIsLoggedIn(true) // Set login status to true
      } else {
        console.error("Failed to fetch user profile, response not OK:", response.status)
        // If token is invalid or expired, treat as not logged in
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        setIsLoggedIn(false)
      }
    } catch (error) {
      console.error("Error fetching user profile:", error)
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
    setShowMeasurements(true)
  }
  const handleCloseMeasurements = () => {
    setShowMeasurements(false)
  }
  const handleBackFromMeasurements = () => {
    setShowMeasurements(false)
  }
  const handleBecomeTailorix = () => {
    if (userProfile?.role === "tailor") {
      navigate("/sub") // Navigate to dashboard if user is already a tailor
      onClose()
    } else {
      navigate("/sub") // Navigate to vendor registration if user is not a tailor
      onClose()
    }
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
  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/") // Redirect to home page after logout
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


    // Prevent background scroll when popup is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])
  // If not logged in and not loading, show the EmailVerificationModal
  if (!isLoggedIn && !loading) {
    return <EmailVerificationModal isOpen={true} onClose={onClose} />
  }

  // Show loading state while fetching profile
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

  // Render sub-modals if active
  if (showMeasurements) {
    return (
      <MeasurementPopup
        onClose={handleCloseMeasurements}
        onBack={handleBackFromMeasurements}
        gender={userProfile?.gender || "Male"}
      />
    )
  }
  if (showEditProfile) {
    return (
      <>
        {/* Desktop Edit Profile */}
        <div className="desktop-only">
          {/* <EditProfile onClose={handleCloseEdit} onBack={() => setShowEditProfile(false)} /> */}
           <EditProfile
            onClose={handleCloseEdit}
            onBack={() => setShowEditProfile(false)}
            userProfile={userProfile} // Pass userProfile
            fetchUserProfile={fetchUserProfile} // Pass fetchUserProfile
          />
        </div>
        {/* Mobile Edit Profile */}
        <div className="mobile-only">
          <MobileEditProfile onClose={handleCloseEdit} onBack={() => setShowEditProfile(false)} />
        </div>
      </>
    )
  }

  // Main Profile Popup content
  return (
    <div className="profile-popup-overlay" onClick={onClose}>
      <div className="profile-popup-exact" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="profile-popup-header">
          <h2>My Profile</h2>
        </div>
        {/* User Info Section */}
        <div className="user-info-section">
          <div className="user-name-row">
            <span className="user-name">
              {userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : "User Name"}
            </span>

            {userProfile?.role === "customer" && (
    <button className="edit-icon" onClick={handleEditClick}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    </button>
  )}
            {/* <button className="edit-icon" onClick={handleEditClick}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </button> */}
          </div>
          <div className="contact-info">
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
        <div className="info-table">
          <div className="table-row-pp">
            <div className="table-cell">
              <span className="table-label">Age</span>
              <span className="table-value">{userProfile?.age || "Not set"}</span>
            </div>
            <div className="table-cell">
              <span className="table-label">Gender</span>
              <span className="table-value">{userProfile?.gender || "Not set"}</span>
            </div>
            <div className="table-cell">
              <span className="table-label">Body type</span>
              <span className="table-value">{userProfile?.bodyType || "Not set"}</span>
            </div>
          </div>
        </div>
        {/* Become a Tailorix / Dashboard Section */}
        <div className="become-tailorix-section" onClick={handleBecomeTailorix} style={{ cursor: "pointer" }}>
          <div className="tailorix-text">
            <h3>{userProfile?.role === "tailor" ? "Dashboard" : "Become a Tailorix"}</h3>
            <p>
              {userProfile?.role === "tailor"
                ? "Access your tailor dashboard and manage orders."
                : "Join Tailorix and earn extra income."}
            </p>
          </div>
        </div>
        {/* Body Measurements Section */}
        <div className="body-measurements-section">
          <div className="measurements-icon">
            <img src={measurements || "/placeholder.svg"} alt="measurement" />
          </div>
          <div className="measurements-text">
            <h3>Body measurements</h3>
            <p>Add your body measurements, to make your order easy</p>
          </div>
          <button className="measurements-edit" onClick={handleMeasurementsClick}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0-2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>
        {/* Connect Instagram Section */}
        <div className="connect-instagram-section">
          <div className="instagram-icon-placeholder">
            <img src={instaicn || "/placeholder.svg"} alt="insta" />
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
          <div className="menu-item" onClick={handleReferClick} style={{ cursor: "pointer" }}>
            <div className="menu-icon-placeholder">
              <img src={refer || "/placeholder.svg"} alt="refer" />
            </div>
            <span className="menu-text">Refer a Tailorix</span>
            <svg
              className="menu-arrow"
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
          <div className="menu-item" onClick={handlePrivacyClick} style={{ cursor: "pointer" }}>
            <div className="menu-icon-placeholder">
              <img src={privacyicn || "/placeholder.svg"} alt="privacy" />
            </div>
            <span className="menu-text">Privacy</span>
            <svg
              className="menu-arrow"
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
          <div className="menu-item" onClick={handleHelpClick} style={{ cursor: "pointer" }}>
            <div className="menu-icon-placeholder">
              <img src={helpicn || "/placeholder.svg"} alt="help" />
            </div>
            <span className="menu-text">Get help</span>
            <svg
              className="menu-arrow"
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
          <div className="menu-item logout-item" onClick={handleLogout} style={{ cursor: "pointer" }}>
            <div className="menu-icon-placeholder">
              <img src={logouticn || "/placeholder.svg"} alt="logout" />
            </div>
            <span className="menu-text">Log out</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePopup
