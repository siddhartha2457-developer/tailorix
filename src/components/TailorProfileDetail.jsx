"use client"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./TailorProfileDetail.css"
import star from "../assets/icons/star.png"

// Helper function to get main image from work photos - EXACTLY like TailorProfile
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  console.log("workPhotos:", workPhotos)

  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    console.log("First work photo path:", photoPath)

    // Clean the path and construct URL - EXACTLY like TailorProfile
    const cleanPath = photoPath.replace(/^\/+/, "")
    const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
    console.log("Constructed URL:", fullUrl)

    return fullUrl
  }

  console.log("Using fallback image:", fallbackImg)
  return fallbackImg
}

const TailorProfileDetail = ({ tailorData, onClose, onBook }) => {
  const navigate = useNavigate()
  const [pickDropService, setPickDropService] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(false)
  const [tailorDetails, setTailorDetails] = useState(null)
  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  useEffect(() => {
    const token = localStorage.getItem("token")
    setIsAuthenticated(!!token)
    // If we have full tailor data from favorites, use it
    if (tailorData.tailorData) {
      setTailorDetails(tailorData.tailorData)
    } else {
      // Otherwise fetch tailor details
      fetchTailorDetails()
    }
  }, [tailorData])

  const fetchTailorDetails = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/customer/tailors/${tailorData.id}`, {
        headers: {
          "Content-Type": "application/json",
          ...(localStorage.getItem("token") && {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          }),
        },
      })

      if (response.ok) {
        const data = await response.json()
        setTailorDetails(data.data.tailor)
      } else {
        console.error("Failed to fetch tailor details")
      }
    } catch (error) {
      console.error("Error fetching tailor details:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleBookNow = () => {
    if (!isAuthenticated) {
      alert("Please login to book a tailor")
      onClose()
      navigate("/login")
      return
    }

    console.log("Booking tailor:", tailorData.name, "with pick & drop:", pickDropService)
    if (onBook) {
      onBook(tailorData, pickDropService)
    } else {
      // Navigate to full profile page for booking
      navigate(`/profile/${tailorData.id}`)
      onClose()
    }
  }

  const handleBackgroundClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  const formatAddress = (address) => {
    if (!address) return "Address not available"
    const parts = []
    if (address.city) parts.push(address.city)
    if (address.state) parts.push(address.state)
    return parts.join(", ")
  }

  const getServicesList = (services) => {
    if (!services || services.length === 0) return "General Tailoring"
    return services
      .slice(0, 3)
      .map((s) => s.name)
      .join(", ")
  }

  if (loading) {
    return (
      <div className="tailor-profile-detail-overlay" onClick={handleBackgroundClick}>
        <div className="tailor-profile-detail-card">
          <div className="profile-detail-loading">
            <div className="loading-spinner"></div>
            <p>Loading tailor details...</p>
          </div>
        </div>
      </div>
    )
  }

  const displayData = tailorDetails || tailorData

  return (
    <div className="tailor-profile-detail-overlay" onClick={handleBackgroundClick}>
      <div className="tailor-profile-detail-card">
        {/* Close Button */}
        <button className="profile-detail-close-btn" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Tailor Image */}
        <div className="profile-detail-image">
          <img
            src={getMainImageFromWorkPhotos(
              displayData.workPhotos || displayData.tailorData?.workPhotos,
              displayData.profileImage || displayData.image || "/placeholder.svg",
            )}
            alt={displayData.businessName || displayData.name}
            crossOrigin="anonymous"
            onLoad={(e) => console.log("Profile detail image loaded successfully:", e.target.src)}
            onError={(e) => {
              console.error("Profile detail image failed to load:", e.target.src)
              console.log("Trying fallback image...")
              e.target.src = displayData.profileImage || displayData.image || "/placeholder.svg"
            }}
          />
        </div>

        {/* Profile Content */}
        <div className="profile-detail-content">
          {/* Name and Title */}
          <div className="profile-detail-header">
            <h2 className="profile-detail-name">
              {displayData.businessName || displayData.name || `${displayData.firstName} ${displayData.lastName}`}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#e91e63" className="verification-badge">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </h2>
            <p className="profile-detail-title">{displayData.tailorType || "Tailorix Expert"}</p>
            {displayData.businessAddress && (
              <p className="profile-detail-location">📍 {formatAddress(displayData.businessAddress)}</p>
            )}
          </div>

          {/* Stats */}
          <div className="profile-detail-stats">
            <div className="profile-stat">
              <img src={star || "/placeholder.svg"} alt="star" />
              <span>
                {displayData.rating?.average?.toFixed(1) || displayData.rating?.toFixed(1)} |{" "}
                {displayData.rating?.count || "24"} Reviews
              </span>
            </div>
            <div className="profile-stat">
              <span>Complete Orders: {displayData.totalOrders || "249"}</span>
            </div>
            {displayData.experience && (
              <div className="profile-stat">
                <span>Experience: {displayData.experience} years</span>
              </div>
            )}
          </div>

          {/* Services */}
          {displayData.services && displayData.services.length > 0 && (
            <div className="profile-detail-services">
              <h4>Services:</h4>
              <p>{getServicesList(displayData.services)}</p>
            </div>
          )}

          {/* Pick and Drop Service */}
          <div className="profile-service-option">
            <label className="service-checkbox-label">
              <input
                type="checkbox"
                checked={pickDropService}
                onChange={(e) => setPickDropService(e.target.checked)}
                className="service-checkbox-input"
              />
              <div className="service-checkbox-custom">
                {pickDropService && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                )}
              </div>
              <span className="service-checkbox-text">I want Pick and drop Service +₹50</span>
            </label>
          </div>

          {/* Description */}
          <div className="profile-detail-description">
            <h3>{displayData.businessName || displayData.name} is a best Tailorix</h3>
            <p>
              {displayData.specializations && displayData.specializations.length > 0
                ? `Specializes in ${displayData.specializations.join(", ")}. `
                : ""}
              Experienced, highly rated tailor who is committed to providing great styles for customers.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="profile-detail-actions">
            {/* <button
              className="profile-detail-view-btn"
              onClick={() => {
                navigate(`/profile/${displayData._id || displayData.id}`)
                onClose()
              }}
            >
              View Full Profile
            </button> */}
            <button className="profile-detail-book-btn" onClick={handleBookNow}>
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TailorProfileDetail
