"use client"
import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import "./TailorGrid.css"
import cardimg1 from "../assets/imagess/card-img1.jpg"
import cardimg2 from "../assets/imagess/card-img2.jpg"
import cardimg3 from "../assets/imagess/card-img3.jpg"
import cardimg4 from "../assets/imagess/card-img4.jpg"
import cardimg5 from "../assets/imagess/card-img5.jpg"
import cardimg6 from "../assets/imagess/card-img6.jpg"
import star from "../assets/icons/star.png"
import filledHeart from "../assets/icons/heart-filled.png"
import outlineHeart from "../assets/icons/heart-outline.png"
import right from "../assets/icons/right.png"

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

const initialTailors = [
 
]

const TailorGrid = () => {
  const [tailors, setTailors] = useState([])
  const [loading, setLoading] = useState(true)
  const [favoriteIds, setFavoriteIds] = useState(new Set())
  const [sectionTitle, setSectionTitle] = useState("All Tailors")
  const navigate = useNavigate()
  const location = useLocation()
  const token = localStorage.getItem("token")

  // Get section from URL parameters
  const urlParams = new URLSearchParams(location.search)
  const section = urlParams.get("section") || "all"

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude
          const lng = position.coords.longitude
          fetchTailorsBySection(section, lat, lng)
        },
        (error) => {
          // Fallback: use default location
          fetchTailorsBySection(section, 25.415, 78.229)
        },
      )
    } else {
      fetchTailorsBySection(section, 25.415, 78.229)
    }

    if (token) {
      fetchFavorites()
    }
  }, [section])

  useEffect(() => {
    // Update isFav status when favoriteIds changes
    setTailors((prev) => prev.map((t) => ({ ...t, isFav: favoriteIds.has(t.id) })))
  }, [favoriteIds])

  const fetchTailorsBySection = async (sectionType, lat, lng) => {
    try {
      setLoading(true)
      let url = ""
      let title = ""

      const storedCity = localStorage.getItem("user_city") || "Panchkula"

      switch (sectionType) {
        case "2km":
          url = `https://dashboard.tailorix.in/api/customer/tailors/nearby?lat=${lat}&lng=${lng}&radiusInKm=5`
          title = "Best Tailor under 2km"
          break
        case "5km":
          url = `https://dashboard.tailorix.in/api/customer/tailors/nearby?lat=${lat}&lng=${lng}&radiusInKm=5`
          title = "Best Men's Tailors under 5km"
          break
        case "city":
          url = `https://dashboard.tailorix.in/api/customer/tailors/nearby?city=${encodeURIComponent(storedCity)}`
          title = `All Tailors in ${storedCity}`
          break
        case "new":
          url = "https://dashboard.tailorix.in/api/tailors/new"
          title = "New Tailors"
          break
        case "all":
        default:
          url = "https://dashboard.tailorix.in/api/tailors"
          title = "All Tailors"
          break
      }

      setSectionTitle(title)
      const res = await fetch(url)
      const data = await res.json()

      if (data.success && data.data && data.data.tailors) {
        setTailors(
          data.data.tailors.map((t, idx) => ({
            id: t._id,
            name: `${t.firstName} ${t.lastName}`,
            price: t.services && t.services.length ? `₹${t.services[0].price}` : "₹300 to 1500",
            rating: t.rating?.average ,
            isFav: favoriteIds.has(t._id),
            cardimg: getMainImageFromWorkPhotos(
              t.workPhotos,
              [cardimg1, cardimg2, cardimg3, cardimg4, cardimg5, cardimg6][idx % 6],
            ),
            isVerified: t.isVerified,
            isBookedFirst: idx === 0, // First tailor gets primary button
          })),
        )
      } else {
        // Fallback to static data
        setTailors(initialTailors)
      }
    } catch (err) {
      console.error("Failed to fetch tailors:", err)
      // Fallback to static data
      setTailors(initialTailors)
    } finally {
      setLoading(false)
    }
  }

  const fetchFavorites = async () => {
    try {
      const res = await fetch("https://dashboard.tailorix.in/api/favorites", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (data.success && data.data && Array.isArray(data.data.favorites)) {
        const favoriteIds = data.data.favorites.map((fav) => fav.tailorId._id || fav.tailorId || fav._id)
        setFavoriteIds(new Set(favoriteIds))
      }
    } catch (err) {
      console.error("Failed to fetch favorites:", err)
    }
  }

  const handleFavToggle = async (tailorId, isFav) => {
    try {
      if (!token) {
        alert("Please login to use favorites.")
        return
      }

      if (!isFav) {
        // Add to favorites
        const res = await fetch("https://dashboard.tailorix.in/api/favorites/add", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ tailorId }),
        })
        const data = await res.json()
        if (!data.success) alert(data.message || "Failed to add favorite")
      } else {
        // Remove from favorites
        const res = await fetch(`https://dashboard.tailorix.in/api/favorites/remove/${tailorId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        const data = await res.json()
        if (!data.success) alert(data.message || "Failed to remove favorite")
      }

      // Update UI
      setTailors((prev) => prev.map((t) => (t.id === tailorId ? { ...t, isFav: !t.isFav } : t)))
    } catch (err) {
      alert("Network error")
    }
  }

  const toggleFavorite = (id) => {
    const tailor = tailors.find((t) => t.id === id)
    if (tailor) {
      handleFavToggle(id, tailor.isFav)
    }
  }

  const handleCardClick = (tailor) => {
    navigate(`/profile/${tailor.id}`)
  }

  const handleBookNow = (id, event) => {
    event.stopPropagation() // Prevent card click
    const tailor = tailors.find((t) => t.id === id)
    handleCardClick(tailor)
  }

  const shouldShowVerificationIcon = (tailor) => {
    let subscription = ""
    if (typeof tailor.subscription === "string") {
      subscription = tailor.subscription.toLowerCase()
    } else if (typeof tailor.subscription === "object") {
      subscription =
        String(tailor.subscription.planName || tailor.subscription.plan || tailor.subscription.type || "").toLowerCase()
    }
    return subscription === "gold" || subscription === "silver"
  }

  if (loading) {
    return (
      <div className="tailor-grid-section">
        <div className="grid-heading">
          <h2>Loading...</h2>
        </div>
        <div className="loading-spinner-container">
          <div className="loading-spinner"></div>
          <p>Loading tailors...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="tailor-grid-section">
        <div className="grid-heading">
          <h2>
            {sectionTitle} <span className="available-text">({tailors.length} Available Tailors)</span>
          </h2>
        </div>
        <div className="tailors-grid">
          {tailors.map((tailor, idx) => (
            <div key={tailor.id} className="grid-card-item" onClick={() => handleCardClick(tailor)}>
              <div className="grid-card-img">
                <img
                  src={tailor.cardimg || "/placeholder.svg"}
                  alt={tailor.name}
                  className="grid-main-img"
                  crossOrigin="anonymous"
                  onLoad={(e) => console.log("Grid image loaded successfully:", e.target.src)}
                  onError={(e) => {
                    console.error("Grid image failed to load:", e.target.src)
                    console.log("Trying fallback image...")
                    const fallbackImages = [cardimg1, cardimg2, cardimg3, cardimg4, cardimg5, cardimg6]
                    e.target.src = fallbackImages[idx % fallbackImages.length]
                  }}
                />
                {/* Heart icon in top right */}
                <div
                  className="grid-heart-icon"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(tailor.id)
                  }}
                >
                  <img src={tailor.isFav ? filledHeart : outlineHeart} alt="heart icon" />
                </div>
                {/* Favourite tag in top left - show for favorites only */}
                {tailor.isFav && <div className="grid-favourite-tag">Favourite</div>}
              </div>
              <div className="grid-card-detail">
                <h4>
                  {tailor.name}
                  {shouldShowVerificationIcon(tailor) && (
                    <img src={right || "/placeholder.svg"} className="grid-verified" alt="verified" />
                  )}
                </h4>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p>{tailor.price}</p>
                  <div className="grid-rating">
                    <img src={star || "/placeholder.svg"} alt="rating" />
                    <span>{tailor.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>
              {/* Book Now Button */}
              <button
                className={`grid-book-btn ${tailor.isBookedFirst ? "primary" : "secondary"}`}
                onClick={(e) => handleBookNow(tailor.id, e)}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default TailorGrid
