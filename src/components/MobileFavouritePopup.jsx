"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./MobileFavouritePopup.css"
import TailorProfileDetail from "./TailorProfileDetail"
import cardimg1 from "../assets/imagess/card-img1.jpg"
import cardimg2 from "../assets/imagess/card-img2.jpg"
import cardimg3 from "../assets/imagess/card-img3.jpg"
import cardimg4 from "../assets/imagess/card-img4.jpg"
import cardimg5 from "../assets/imagess/card-img5.jpg"
import cardimg6 from "../assets/imagess/card-img6.jpg"
import star from "../assets/icons/star.png"
import filledHeart from "../assets/icons/heart-filled.png"
import outlineHeart from "../assets/icons/heart-outline.png"

// Helper function to get main image from work photos - EXACTLY like desktop version
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  console.log("workPhotos:", workPhotos)

  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    console.log("First work photo path:", photoPath)

    // Clean the path and construct URL - EXACTLY like desktop version
    const cleanPath = photoPath.replace(/^\/+/, "")
    const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
    console.log("Constructed URL:", fullUrl)

    return fullUrl
  }

  console.log("Using fallback image:", fallbackImg)
  return fallbackImg
}

const MobileFavouritePopup = ({ onClose }) => {
  const navigate = useNavigate()
  const [tailors, setTailors] = useState([])
  const [selectedTailor, setSelectedTailor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  // Check authentication on component mount - same as desktop version
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      setIsAuthenticated(true)
      fetchFavorites()
    } else {
      setIsAuthenticated(false)
      setLoading(false)
      setTailors([]) // Ensure no tailors are shown for unauthenticated users
      setError("Please login to view your favorites") // Set error message for unauthenticated state
    }
  }, [])

  // Fetch favorites from backend - same logic as desktop version
  const fetchFavorites = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/favorites`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        console.log("Mobile favorites fetched:", data)
        // Transform backend data to match component structure
        const transformedTailors = data.data.favorites.map((fav) => ({
          id: fav.tailorId._id,
          name: fav.tailorId.businessName || `${fav.tailorId.firstName} ${fav.tailorId.lastName}`,
          price: getServicePriceRange(fav.tailorId.services),
          rating: fav.tailorId.rating?.average ,
          isFav: true, // All fetched tailors are favorites
          image: getMainImageFromWorkPhotos(
            fav.tailorId.workPhotos,
            fav.tailorId.profileImage || "/placeholder.svg?height=120&width=120",
          ),
          // Store full tailor data for profile detail
          tailorData: fav.tailorId,
          addedAt: fav.addedAt,
        }))
        setTailors(transformedTailors)
        setError(null) // Clear any previous errors on success
      } else if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem("token")
        setIsAuthenticated(false)
        setError("Your session has expired. Please login again.")
        setTailors([]) // Clear tailors on session expiry
      } else {
        throw new Error("Failed to fetch favorites")
      }
    } catch (err) {
      console.error("Error fetching mobile favorites:", err)
      setError("Failed to load favorites. Please try again.")
      setTailors([]) // Clear tailors on error
    } finally {
      setLoading(false)
    }
  }

  // Helper function to get price range from services - same as desktop version
  const getServicePriceRange = (services) => {
    if (!services || services.length === 0) return "₹300 to 1500"
    const prices = services.map((s) => s.price).filter((p) => p > 0)
    if (prices.length === 0) return "₹300 to 1500"
    const minPrice = Math.min(...prices)
    const maxPrice = Math.max(...prices)
    return `₹${minPrice} to ${maxPrice}`
  }

  // Helper function to get random fallback image - same as desktop version
  const getRandomImage = () => {
    const images = [cardimg1, cardimg2, cardimg3, cardimg4, cardimg5, cardimg6]
    return images[Math.floor(Math.random() * images.length)]
  }

  // Toggle favorite status - same logic as desktop version
  const toggleFavourite = async (tailorId) => {
    if (!isAuthenticated) {
      handleAuthRequired() // Call the auth required handler
      return
    }

    try {
      const tailor = tailors.find((t) => t.id === tailorId)
      if (tailor.isFav) {
        // Remove from favorites
        const response = await fetch(`${API_BASE_URL}/favorites/remove/${tailorId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })

        if (response.ok) {
          // Remove from local state
          setTailors((prev) => prev.filter((t) => t.id !== tailorId))
        } else {
          throw new Error("Failed to remove from favorites")
        }
      } else {
        // Add to favorites
        const response = await fetch(`${API_BASE_URL}/favorites/add`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ tailorId }),
        })

        if (response.ok) {
          // Update local state
          setTailors((prev) => prev.map((t) => (t.id === tailorId ? { ...t, isFav: true } : t)))
        } else {
          throw new Error("Failed to add to favorites")
        }
      }
    } catch (err) {
      console.error("Error toggling mobile favorite:", err)
      alert("Failed to update favorites. Please try again.")
    }
  }

  const handleCloseProfile = () => {
    setSelectedTailor(null)
  }

  const handleBookTailor = (tailorData, withPickDrop) => {
    console.log("Mobile booking confirmed:", tailorData.name, "Pick & Drop:", withPickDrop)
    // Navigate to tailor profile page for booking
    if (tailorData.id) {
      navigate(`/profile/${tailorData.id}`)
      onClose() // Close the popup
    }
    setSelectedTailor(null)
  }

  const handleCardClick = (tailor) => {
    setSelectedTailor(tailor)
  }

  const handleAuthRequired = () => {
    onClose() // Close the popup
    navigate("/login") // Redirect to login page
  }

  // Loading state
  if (loading) {
    return (
      <div className="mobile-favourite-popup-overlay" onClick={onClose}>
        <div className="mobile-favourite-popup" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-favourite-header">
            <button className="mobile-back-btn" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <h2>Favourite</h2>
            <div className="mobile-header-spacer"></div>
          </div>
          <div className="mobile-favourite-content">
            <div className="mobile-loading-container">
              <div className="mobile-loading-spinner"></div>
              <p>Loading your favorites...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Not authenticated state (or error that requires login)
  if (!isAuthenticated || error) {
    return (
      <div className="mobile-favourite-popup-overlay" onClick={onClose}>
        <div className="mobile-favourite-popup" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-favourite-header">
            <button className="mobile-back-btn" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <h2>Favourite</h2>
            <div className="mobile-header-spacer"></div>
          </div>
          <div className="mobile-favourite-content">
            <div className="mobile-auth-required">
              <div className="mobile-auth-content">
                <div className="mobile-auth-icon">💝</div>
                <h3>{error || "Login Required"}</h3> {/* Display error message or default */}
                <p>Please login to view and manage your favorite tailors.</p>
                <button className="mobile-auth-login-btn" onClick={handleAuthRequired}>
                  Login Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mobile-favourite-popup-overlay" onClick={onClose}>
      <div className="mobile-favourite-popup" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="mobile-favourite-header">
          <button className="mobile-back-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <h2>Favourite</h2>
          {tailors.length > 0 && <span className="mobile-favourite-count">({tailors.length} tailors)</span>}
          <div className="mobile-header-spacer"></div>
        </div>

        {/* Content */}
        <div className="mobile-favourite-content">
          {error && (
            <div className="mobile-error-container">
              <p>{error}</p>
              <button onClick={fetchFavorites} className="mobile-retry-btn">
                Retry
              </button>
            </div>
          )}

          {tailors.length === 0 && !error ? (
            <div className="mobile-empty-favorites">
              <div className="mobile-empty-icon">💝</div>
              <h3>No Favorites Yet</h3>
              <p>Start adding tailors to your favorites to see them here</p>
              <button onClick={onClose} className="mobile-browse-btn">
                Browse Tailors
              </button>
            </div>
          ) : (
            <>
              <div className="mobile-favourite-section-title">
                <h3>Your Favorite Tailors ({tailors.length})</h3>
              </div>

              <div className="mobile-favourite-grid">
                {tailors.map((tailor) => (
                  <div key={tailor.id} className="mobile-favourite-card" onClick={() => handleCardClick(tailor)}>
                    <div className="mobile-favourite-card-image">
                      <img
                        src={tailor.image || "/placeholder.svg"}
                        alt={tailor.name}
                        crossOrigin="anonymous"
                        onLoad={(e) => console.log("Mobile favorite image loaded successfully:", e.target.src)}
                        onError={(e) => {
                          console.error("Mobile favorite image failed to load:", e.target.src)
                          console.log("Trying mobile fallback image...")
                          e.target.src = getRandomImage()
                        }}
                      />
                      <div className="mobile-favourite-tag">
                        <span>Favourite</span>
                        <button
                          className="mobile-favourite-heart-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleFavourite(tailor.id)
                          }}
                        >
                          {tailor.isFav ? (
                            <img src={filledHeart || "/placeholder.svg"} alt="filled heart" />
                          ) : (
                            <img src={outlineHeart || "/placeholder.svg"} alt="outline heart" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="mobile-favourite-card-details">
                      <h4 className="mobile-favourite-card-name">{tailor.name}</h4>
                      <div className="mobile-favourite-card-info">
                        <span className="mobile-favourite-card-price">{tailor.price}</span>
                        <div className="mobile-favourite-card-rating">
                          <img src={star || "/placeholder.svg"} alt="star" />
                          <span>{typeof tailor.rating === "number" ? tailor.rating.toFixed(1) : tailor.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Tailor Profile Detail */}
        {selectedTailor && (
          <TailorProfileDetail tailorData={selectedTailor} onClose={handleCloseProfile} onBook={handleBookTailor} />
        )}
      </div>
    </div>
  )
}

export default MobileFavouritePopup
