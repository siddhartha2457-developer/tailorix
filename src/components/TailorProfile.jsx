"use client"
import { useState, useEffect } from "react"
import "./TailorProfile.css"
import cardimg1 from "../assets/imagess/card-img1.jpg"
import cardimg2 from "../assets/imagess/card-img2.jpg"
import cardimg3 from "../assets/imagess/card-img3.jpg"
import cardimg4 from "../assets/imagess/card-img4.jpg"
import cardimg5 from "../assets/imagess/card-img5.jpg"
import cardimg6 from "../assets/imagess/card-img6.jpg"
import filledHeart from "../assets/icons/heart-filled.png"
import outlineHeart from "../assets/icons/heart-outline.png"
import right from "../assets/icons/right.png"
import CheckPricesModal from "./CheckPricesModal"
import BookingSuccessModal from "./BookingSuccessModal"
import WorkPhotosModal from "./WorkPhotosModal"
import { Link } from "react-router-dom"
// import right from "../assets/icons/right.png"
// import star from "../assets/icons/star.png"

const nearbyTailors = [
 
]

const TailorProfile = ({ tailorData, onClose }) => {
  const [showCheckPrices, setShowCheckPrices] = useState(false)
  const [showWorkPhotos, setShowWorkPhotos] = useState(false)
  const [nearbyTailorsList, setNearbyTailorsList] = useState(nearbyTailors)
  const [showBookingSuccess, setShowBookingSuccess] = useState(false)
  const [actualNearbyTailors, setActualNearbyTailors] = useState([])

  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  // Fetch nearby tailors from backend
  useEffect(() => {
    console.log("TailorProfile received data:", tailorData)
    if (tailorData.workPhotos) {
      console.log("Work photos array:", tailorData.workPhotos)
      tailorData.workPhotos.forEach((photo, index) => {
        console.log(`Photo ${index}:`, photo)
      })
    }
  }, [tailorData])

  useEffect(() => {
    const fetchNearbyTailors = async () => {
      try {
        // First try to get user's current location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const lat = position.coords.latitude
              const lng = position.coords.longitude

              // Fetch nearby tailors within 5km using coordinates
              const response = await fetch(
                `${API_BASE_URL}/customer/tailors/nearby?lat=${lat}&lng=${lng}&radiusInKm=5&limit=6`,
                {
                  headers: {
                    "Content-Type": "application/json",
                    ...(localStorage.getItem("token") && {
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                    }),
                  },
                },
              )

              if (response.ok) {
                const data = await response.json()
                if (data.success && data.data && data.data.tailors) {
                  // Filter out the current tailor from nearby results
                  const filteredTailors = data.data.tailors.filter((t) => t._id !== tailorData.id)

                  // Format the tailors data
                  const formattedTailors = filteredTailors.slice(0, 6).map((tailor) => ({
                    id: tailor._id,
                    name: tailor.businessName || `${tailor.firstName} ${tailor.lastName}`,
                    price: formatPriceRange(tailor.services),
                    rating: tailor.rating?.average?.toFixed(1) ,
                    isFav: false, // You can integrate with favorites API later
                    cardimg: getMainImageFromWorkPhotos(tailor.workPhotos, cardimg1),
                    isVerified: tailor.isVerified || false,
                    profileImage: tailor.profileImage,
                    businessName: tailor.businessName,
                    firstName: tailor.firstName,
                    lastName: tailor.lastName,
                    services: tailor.services,
                    workPhotos: tailor.workPhotos,
                  }))

                  setActualNearbyTailors(formattedTailors)
                }
              }
            },
            async (error) => {
              console.error("Geolocation error:", error)
              // Fallback: use city-based search
              const city = tailorData?.businessAddress?.city || "Delhi"
              const response = await fetch(
                `${API_BASE_URL}/customer/tailors/nearby?city=${encodeURIComponent(city)}&limit=6`,
                {
                  headers: {
                    "Content-Type": "application/json",
                    ...(localStorage.getItem("token") && {
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                    }),
                  },
                },
              )

              if (response.ok) {
                const data = await response.json()
                if (data.success && data.data && data.data.tailors) {
                  const filteredTailors = data.data.tailors.filter((t) => t._id !== tailorData.id)
                  const formattedTailors = filteredTailors.slice(0, 6).map((tailor) => ({
                    id: tailor._id,
                    name: tailor.businessName || `${tailor.firstName} ${tailor.lastName}`,
                    price: formatPriceRange(tailor.services),
                    rating: tailor.rating?.average?.toFixed(1) ,
                    isFav: false,
                    cardimg: getMainImageFromWorkPhotos(tailor.workPhotos, cardimg1),
                    isVerified: tailor.isVerified || false,
                    profileImage: tailor.profileImage,
                    businessName: tailor.businessName,
                    firstName: tailor.firstName,
                    lastName: tailor.lastName,
                    services: tailor.services,
                    workPhotos: tailor.workPhotos,
                  }))
                  setActualNearbyTailors(formattedTailors)
                }
              }
            },
          )
        } else {
          // Geolocation not supported, use city-based search
          const city = tailorData?.businessAddress?.city || "Delhi"
          const response = await fetch(
            `${API_BASE_URL}/customer/tailors/nearby?city=${encodeURIComponent(city)}&limit=6`,
            {
              headers: {
                "Content-Type": "application/json",
                ...(localStorage.getItem("token") && {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                }),
              },
            },
          )

          if (response.ok) {
            const data = await response.json()
            if (data.success && data.data && data.data.tailors) {
              const filteredTailors = data.data.tailors.filter((t) => t._id !== tailorData.id)
              const formattedTailors = filteredTailors.slice(0, 6).map((tailor) => ({
                id: tailor._id,
                name: tailor.businessName || `${tailor.firstName} ${tailor.lastName}`,
                price: formatPriceRange(tailor.services),
                rating: tailor.rating?.average?.toFixed(1) ,
                isFav: false,
                cardimg: getMainImageFromWorkPhotos(tailor.workPhotos, cardimg1),
                isVerified: tailor.isVerified || false,
                profileImage: tailor.profileImage,
                businessName: tailor.businessName,
                firstName: tailor.firstName,
                lastName: tailor.lastName,
                services: tailor.services,
                workPhotos: tailor.workPhotos,
              }))
              setActualNearbyTailors(formattedTailors)
            }
          }
        }
      } catch (error) {
        console.error("Error fetching nearby tailors:", error)
        // Keep using static data as fallback
      }
    }

    if (tailorData) {
      fetchNearbyTailors()
    }
  }, [tailorData])

  const toggleNearbyFav = (id) => {
    setNearbyTailorsList((prev) =>
      prev.map((tailor) => (tailor.id === id ? { ...tailor, isFav: !tailor.isFav } : tailor)),
    )
  }

  const handleCheckPrices = () => {
    setShowCheckPrices(true)
  }

  const handleViewWorkPhotos = () => {
    setShowWorkPhotos(true)
  }

  const handleBookNow = () => {
    setShowBookingSuccess(true)
  }

  const handleBackToHome = () => {
    setShowBookingSuccess(false)
    // Optionally: window.location.href = "/" or useNavigate if you want to redirect
  }

  // Format address from backend data
  const formatAddress = (address) => {
    if (!address) return "Address not available"
    const parts = []
    if (address.street) parts.push(address.street)
    if (address.area) parts.push(address.area)
    if (address.city) parts.push(address.city)
    if (address.state) parts.push(address.state)
    if (address.pincode) parts.push(address.pincode)
    return parts.join(", ")
  }

  // Get main profile image - use first work photo if available, otherwise use profile image
  const getMainProfileImage = () => {
    console.log("tailorData.workPhotos:", tailorData.workPhotos)

    if (tailorData.workPhotos && tailorData.workPhotos.length > 0) {
      const photoPath = tailorData.workPhotos[0]
      console.log("First work photo path:", photoPath)

      // Clean the path and construct URL
      const cleanPath = photoPath.replace(/^\/+/, "")
      const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
      console.log("Constructed URL:", fullUrl)

      return fullUrl
    }

    // Fallback to profile image or default
    if (tailorData.profileImage) {
      console.log("Using profile image:", tailorData.profileImage)
      return tailorData.profileImage
    }

    console.log("Using default cardimg1")
    return cardimg1
  }

  // Helper function to get main image from work photos - same as Cardsection
  const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
    if (workPhotos && workPhotos.length > 0) {
      const photoPath = workPhotos[0]
      const cleanPath = photoPath.replace(/^\/+/, "")
      const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
      return fullUrl
    }
    return fallbackImg
  }

  // Helper function to format price range from services
  const formatPriceRange = (services) => {
    if (!services || services.length === 0) {
      return "₹300 to 1500" // Default price range
    }

    let minPrice = Number.POSITIVE_INFINITY
    let maxPrice = 0

    services.forEach((service) => {
      if (service.price) {
        if (typeof service.price === "number") {
          minPrice = Math.min(minPrice, service.price)
          maxPrice = Math.max(maxPrice, service.price)
        } else if (service.price.min && service.price.max) {
          minPrice = Math.min(minPrice, service.price.min)
          maxPrice = Math.max(maxPrice, service.price.max)
        }
      }
    })

    if (minPrice === Number.POSITIVE_INFINITY) {
      return "₹300 to 1500"
    }

    return `₹${minPrice} to ${maxPrice}`
  }

  // Use actual nearby tailors if available, otherwise use static data
  const displayTailors = actualNearbyTailors.length > 0 ? actualNearbyTailors : nearbyTailorsList

  const shouldShowVerificationIcon = (tailor) => {
    let subscription = ""
    if (typeof tailor.subscription === "string") {
      subscription = tailor.subscription.toLowerCase()
    } else if (typeof tailor.subscription === "object") {
      subscription =
        String(
          tailor.subscription.planName ||
          tailor.subscription.plan ||
          tailor.subscription.type ||
          ""
        ).toLowerCase()
    }
    return subscription === "gold" || subscription === "silver"
  }

  return (
    <div className="tailor-profile-page desktop-only">
      <div className="profile-container">
        <div className="profile-main">
          <div className="profile-image-section">
            <img
              src={getMainProfileImage() || "/placeholder.svg"}
              alt={tailorData.name}
              className="profile-main-image"
              crossOrigin="anonymous"
              onLoad={(e) => console.log("Image loaded successfully:", e.target.src)}
              onError={(e) => {
                console.error("Image failed to load:", e.target.src)
                console.log("Trying fallback image...")
                e.target.src = cardimg1
              }}
            />
            {tailorData.workPhotos && tailorData.workPhotos.length > 0 && (
              <button className="view-work-photos-btn" onClick={handleViewWorkPhotos}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21,15 16,10 5,21" />
                </svg>
                View Work Photos ({tailorData.workPhotos.length})
              </button>
            )}
          </div>
          <div className="profile-details-section">
            <div className="profile-header">
              <h1 className="tailor-name">
                {tailorData.name}
                {shouldShowVerificationIcon(tailorData) && (
                  <img src={right || "/placeholder.svg"} alt="verified" className="verified-badge4" />
                )}
              </h1>
              {shouldShowVerificationIcon(tailorData) && (
    <p className="tailor-type">Verified Tailor</p>
  )}
            </div>
            <div className="profile-stats">
              <div className="stat-item">
                {/* <img src={star || "/placeholder.svg"} alt="rating" className="stat-icon" /> */}
                {/* <span className="stat-value">
                  {tailorData.rating?.toFixed(1) || tailorData.rating || "4.0"} Ratings
                </span> */}
              </div>
              <div className="stat-item">
                <span className="stat-value">{tailorData.rating?.count || "84"} Reviews</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">99% Response rate</span>
              </div>
              {tailorData.workPhotos && tailorData.workPhotos.length > 0 && (
                <div className="stat-item">
                  <span className="stat-value">{tailorData.workPhotos.length} Work Photos</span>
                </div>
              )}
            </div>
            <div className="profile-info-tp">
              <p className="shop-address">{formatAddress(tailorData.businessAddress)}</p>
              <p className="contact-info">Contact: {tailorData.phone || "+91 9876543321"}</p>
              {tailorData.experience && <p className="experience-info">Experience: {tailorData.experience} years</p>}
            </div>
            <div className="profile-actions">
              <button className="check-prices-btn" onClick={handleCheckPrices}>
                Check Prices
              </button>
              {tailorData.workPhotos && tailorData.workPhotos.length > 0 && (
                <button className="view-work-btn" onClick={handleViewWorkPhotos}>
                  View Work
                </button>
              )}
              <button className="book-now-btn" onClick={handleCheckPrices}>
                Book Now
              </button>
            </div>
          </div>
        </div>
        <div className="nearby-section">
  <h2 className="nearby-title">
    Find more Tailor near by <span className="nearby-subtitle">(with pick and drop service)</span>
  </h2>
  
  {displayTailors.length === 0 ? (
    <div className="coming-soon-message">
       Stay tuned! New tailor profiles launching soon near you
    </div>
  ) : (
    <div className="nearby-tailors">
      {displayTailors.map((tailor, index) => (
        <Link
          key={tailor._id || tailor.id || index}
          to={`/profile/${tailor.id}`}
          style={{
            textDecoration: "none",
            color: "inherit",
            display: "block",
          }}
        >
          <div className="nearby-card">
            <div className="nearby-card-img">
              <img
                src={tailor.cardimg || tailor.profileImage || cardimg1}
                alt={tailor.businessName || tailor.name}
                className="nearby-img"
                crossOrigin="anonymous"
                onError={(e) => {
                  const fallbackImages = [cardimg1, cardimg2, cardimg3, cardimg4, cardimg5, cardimg6]
                  e.target.src = fallbackImages[index % fallbackImages.length]
                }}
              />
              <div
                className="nearby-heart"
                onClick={(e) => {
                  e.preventDefault()
                  toggleNearbyFav(tailor._id || tailor.id)
                }}
              >
                <img src={tailor.isFav ? filledHeart : outlineHeart} alt="heart" />
              </div>
              {tailor.isFav && <div className="nearby-favourite-tag">Favourite</div>}
            </div>
            <div className="nearby-details">
              <h4 className="nearby-name">
                {tailor.businessName || tailor.name || `${tailor.firstName} ${tailor.lastName}`}
              </h4>
              <div className="nearby-info">
                <span className="nearby-price">{tailor.price}</span>
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )}
</div>

      </div>
      {showCheckPrices && (
        <CheckPricesModal isOpen={showCheckPrices} onClose={() => setShowCheckPrices(false)} tailor={tailorData} />
      )}

      {showWorkPhotos && (
        <WorkPhotosModal
          workPhotos={tailorData.workPhotos}
          tailorName={tailorData.name}
          onClose={() => setShowWorkPhotos(false)}
        />
      )}
      {showBookingSuccess && <BookingSuccessModal />}
    </div>
  )
}

export default TailorProfile
