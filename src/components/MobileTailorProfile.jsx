"use client"

import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./MobileTailorProfile.css"
import cardimg1 from "../assets/imagess/card-img1.jpg"
import star from "../assets/icons/star.png"
import right from "../assets/icons/right.png"
import BookingSuccessModal from "./BookingSuccessModal"
import MobileCheckPricesModal from "./MobileCheckPricesModal"

const MobileTailorProfile = ({ tailorData, onClose, isVisible = true }) => {
  const [pickDropService, setPickDropService] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [showBookingSuccess, setShowBookingSuccess] = useState(false)
  const [showCheckPrices, setShowCheckPrices] = useState(false)
  const [dragStartY, setDragStartY] = useState(0)
  const [dragCurrentY, setDragCurrentY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [actualNearbyTailors, setActualNearbyTailors] = useState([])
  const [isClosing, setIsClosing] = useState(false)
  const [photoTouchStart, setPhotoTouchStart] = useState(0)
  const [photoTouchEnd, setPhotoTouchEnd] = useState(0)
  const [isPhotoSliding, setIsPhotoSliding] = useState(false)
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [isFav, setIsFav] = useState(tailorData.isFav || false)

  const bottomSheetRef = useRef(null)
  const photoSliderRef = useRef(null)
  const navigate = useNavigate()

  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  // const handleClose = () => {
  //   setIsClosing(true)
  //   setTimeout(() => {
  //     if (onClose) {
  //       onClose()
  //     }
  //   }, 300)
  // }

  const handleClose = () => {
  setIsClosing(true)
  setTimeout(() => {
    navigate("/")
  }, 300) // allows any animation to complete
}


  useEffect(() => {
    console.log("MobileTailorProfile received data:", tailorData)
    if (tailorData.workPhotos) {
      console.log("Work photos array:", tailorData.workPhotos)
      tailorData.workPhotos.forEach((photo, index) => {
        console.log(`Photo ${index}:`, photo)
      })
    }
  }, [tailorData])

  const getAllPhotos = () => {
    const photos = []

    if (tailorData.workPhotos && tailorData.workPhotos.length > 0) {
      tailorData.workPhotos.forEach((photo) => {
        const cleanPath = photo.replace(/^\/+/, "")
        const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
        photos.push(fullUrl)
      })
    }

    if (photos.length === 0) {
      if (tailorData.profileImage) {
        photos.push(tailorData.profileImage)
      } else {
        photos.push(cardimg1)
      }
    }

    return photos
  }

  const allPhotos = getAllPhotos()

  const handlePhotoTouchStart = (e) => {
    setPhotoTouchStart(e.targetTouches[0].clientX)
    setIsPhotoSliding(true)
  }

  const handlePhotoTouchMove = (e) => {
    if (!isPhotoSliding) return
    setPhotoTouchEnd(e.targetTouches[0].clientX)
  }

  const handlePhotoTouchEnd = () => {
    if (!isPhotoSliding) return

    const touchDiff = photoTouchStart - photoTouchEnd
    const minSwipeDistance = 50

    if (Math.abs(touchDiff) > minSwipeDistance) {
      if (touchDiff > 0) {
        nextPhoto()
      } else {
        prevPhoto()
      }
    }

    setIsPhotoSliding(false)
    setPhotoTouchStart(0)
    setPhotoTouchEnd(0)
  }

  const nextPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev === allPhotos.length - 1 ? 0 : prev + 1))
  }

  const prevPhoto = () => {
    setCurrentPhotoIndex((prev) => (prev === 0 ? allPhotos.length - 1 : prev - 1))
  }

  useEffect(() => {
    const fetchNearbyTailors = async () => {
      try {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const lat = position.coords.latitude
              const lng = position.coords.longitude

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
            async (error) => {
              console.error("Geolocation error:", error)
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
      }
    }

    if (tailorData) {
      fetchNearbyTailors()
    }
  }, [tailorData])

  const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
    if (workPhotos && workPhotos.length > 0) {
      const photoPath = workPhotos[0]
      const cleanPath = photoPath.replace(/^\/+/, "")
      const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
      return fullUrl
    }
    return fallbackImg
  }

  const formatPriceRange = (services) => {
    if (!services || services.length === 0) {
      return "₹300 to 1500"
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

  const getMainProfileImage = () => {
    console.log("tailorData.workPhotos:", tailorData.workPhotos)

    if (tailorData.workPhotos && tailorData.workPhotos.length > 0) {
      const photoPath = tailorData.workPhotos[0]
      console.log("First work photo path:", photoPath)

      const cleanPath = photoPath.replace(/^\/+/, "")
      const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
      console.log("Constructed URL:", fullUrl)

      return fullUrl
    }

    if (tailorData.profileImage) {
      console.log("Using profile image:", tailorData.profileImage)
      return tailorData.profileImage
    }

    console.log("Using default cardimg1")
    return cardimg1
  }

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

  const handleTouchStart = (e) => {
    setDragStartY(e.touches[0].clientY)
    setIsDragging(true)
  }

  const handleTouchMove = (e) => {
    if (!isDragging) return

    const currentY = e.touches[0].clientY
    const deltaY = dragStartY - currentY

    setDragCurrentY(deltaY)

    // Prevent default scrolling when dragging
    if (Math.abs(deltaY) > 10) {
      e.preventDefault()
    }
  }

  const handleTouchEnd = () => {
    if (!isDragging) return

    const threshold = 80
    const velocity = Math.abs(dragCurrentY) / 100

    // Smooth expansion/collapse based on drag distance and velocity
    if (dragCurrentY > threshold || velocity > 0.5) {
      setIsExpanded(true)
    } else if (dragCurrentY < -threshold || velocity > 0.5) {
      setIsExpanded(false)
    }

    setIsDragging(false)
    setDragCurrentY(0)
  }

  const handleBookNow = () => {
    setShowCheckPrices(true)
  }

  const handleMessage = () => {
    console.log("Message tailor clicked")
  }

  const handleBackToHome = () => {
    setShowBookingSuccess(false)
    navigate("/")
  }

  const handleCloseCheckPrices = () => {
    setShowCheckPrices(false)
  }

  const shouldShowVerificationIcon = (tailor) => {
  let subscription = ""
  if (typeof tailor.subscription === "string") {
    subscription = tailor.subscription.toLowerCase()
  } else if (typeof tailor.subscription === "object") {
    subscription =
      String(tailor.subscription?.planName || tailor.subscription?.plan || tailor.subscription?.type || "").toLowerCase()
  }
  return subscription === "gold" || subscription === "silver"
}

const token = localStorage.getItem("token")

const handleFavToggle = async () => {
  if (!token) {
    alert("Please login to use favorites.")
    return
  }
  try {
    if (!isFav) {
      // Add to favorites
      const res = await fetch("https://dashboard.tailorix.in/api/favorites/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ tailorId: tailorData.id || tailorData._id }),
      })
      const data = await res.json()
      if (!data.success) alert(data.message || "Failed to add favorite")
    } else {
      // Remove from favorites
      const res = await fetch(`https://dashboard.tailorix.in/api/favorites/remove/${tailorData.id || tailorData._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (!data.success) alert(data.message || "Failed to remove favorite")
    }
    setIsFav(!isFav)
  } catch (err) {
    alert("Network error")
  }
}

const handleShareProfile = () => {
  const shareUrl = `${window.location.origin}/profile/${tailorData.id || tailorData._id}`
  const shareText = `Check out ${tailorData.name || tailorData.businessName} on Tailorix!`
  if (navigator.share) {
    navigator.share({
      title: tailorData.name || tailorData.businessName,
      text: shareText,
      url: shareUrl,
    }).catch((err) => {
      alert("Could not share: " + err)
    })
  } else {
    // fallback: copy to clipboard
    navigator.clipboard.writeText(shareUrl)
    alert("Profile link copied to clipboard!")
  }
}

  if (!isVisible) return null

  return (
    <>
      <div className={`mobile-tailor-profile mobile-only ${isClosing ? "closing" : "visible"}`}>
        <div className="mobile-profile-header2">
          <button className="mobile-back-btn" onClick={handleClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6"></polyline>
            </svg>
          </button>
          <div className="mobile-header-actions">
            <button className="mobile-share-btn" onClick={handleShareProfile}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <polyline points="16,6 12,2 8,6" />
                <line x1="12" y1="2" x2="12" y2="15" />
              </svg>
            </button>
            <button className="mobile-heart-btn" onClick={handleFavToggle}>
              {isFav ? (
                // Filled pink heart
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#e91e63" stroke="none">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              ) : (
                // Outline heart
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#e91e63" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="mobile-photo-slider" ref={photoSliderRef}>
          <div
            className="photo-slider-container"
            onTouchStart={handlePhotoTouchStart}
            onTouchMove={handlePhotoTouchMove}
            onTouchEnd={handlePhotoTouchEnd}
          >
            <div
              className="photo-slider-track"
              style={{
                transform: `translateX(-${currentPhotoIndex * 100}%)`,
                transition: isPhotoSliding ? "none" : "transform 0.3s ease-out",
              }}
            >
              {allPhotos.map((photo, index) => (
                <div key={index} className="photo-slide">
                  <img
                    src={photo || "/placeholder.svg"}
                    alt={`${tailorData.name} work ${index + 1}`}
                    crossOrigin="anonymous"
                    onError={(e) => {
                      console.error("Photo failed to load:", e.target.src)
                      e.target.src = cardimg1
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {allPhotos.length > 1 && (
            <>
              <button
                className="photo-nav-btn photo-nav-prev"
                onClick={prevPhoto}
                style={{ display: currentPhotoIndex === 0 ? "none" : "flex" }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15,18 9,12 15,6"></polyline>
                </svg>
              </button>
              <button
                className="photo-nav-btn photo-nav-next"
                onClick={nextPhoto}
                style={{ display: currentPhotoIndex === allPhotos.length - 1 ? "none" : "flex" }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9,18 15,12 9,6"></polyline>
                </svg>
              </button>
            </>
          )}

          {allPhotos.length > 1 && (
            <div className="photo-counter">
              {currentPhotoIndex + 1} / {allPhotos.length}
            </div>
          )}
        </div>

        <div
          className={`mobile-bottom-sheet ${isExpanded ? "expanded" : ""} ${isDragging ? "dragging" : ""}`}
          ref={bottomSheetRef}
          style={{
            transform: isDragging ? `translateY(${-dragCurrentY}px)` : "",
            transition: isDragging ? "none" : "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }}
        >
          <div
            className="drag-handle"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div className="drag-indicator"></div>
          </div>

          <div className="mobile-profile-header-info">
            <div className="profile-avatar">
              <img
                src={getMainProfileImage() || cardimg1}
                alt={tailorData.name}
                crossOrigin="anonymous"
                onError={(e) => {
                  e.target.src = cardimg1
                }}
              />
            </div>
            <div className="profile-header-text">
              <h1 className="mobile-tailor-name">
                {tailorData.name || tailorData.businessName || `${tailorData.firstName} ${tailorData.lastName}`}
                {shouldShowVerificationIcon(tailorData) && (
                  <img src={right || "/placeholder.svg"} alt="verified" className="mobile-verified" />
                )}
              </h1>
              <p className="mobile-tailor-type">
                {shouldShowVerificationIcon(tailorData) ? "Verified Tailor" : "Tailorix Expert"}
              </p>
            </div>
          </div>

          <div className="mobile-stats">
            <div className="mobile-stat">
              <img src={star || "/placeholder.svg"} alt="rating" />
              <span>
                {tailorData.rating?.average?.toFixed(1) || tailorData.rating || "4.5"} |{" "}
                {tailorData.rating?.count || "24"} Reviews
              </span>
            </div>
            <div className="mobile-stat">
              <span>Complete Orders: {tailorData.totalOrders || "249"}</span>
            </div>
          </div>

          <div className="mobile-service-option">
            <label className="service-checkbox">
              <input type="checkbox" checked={pickDropService} onChange={(e) => setPickDropService(e.target.checked)} />
              <span className="checkmark">✓</span>
              <span className="service-text">I want Pick and drop Service +₹50</span>
            </label>
          </div>

          <div className="expandable-content">
            <div className="mobile-description">
              <h3>{tailorData.name || tailorData.businessName} is a best Tailorix</h3>
              <p>
                {tailorData.description ||
                  "Tailorix are experienced, highly rated tailor who are committed to providing great styles for customers"}
              </p>
            </div>

            <div className="mobile-details-section">
              <h3>Tailor Details</h3>
              <p>Response rate: {tailorData.responseRate || "90%"}</p>
              <p>Responds within an hour</p>
              {tailorData.experience && <p>Experience: {tailorData.experience} years</p>}
              {tailorData.businessAddress && <p>Address: {formatAddress(tailorData.businessAddress)}</p>}
              {tailorData.phone && <p>Contact: {tailorData.phone}</p>}
              {tailorData.workPhotos && tailorData.workPhotos.length > 0 && (
                <p>Work Photos: {tailorData.workPhotos.length} available</p>
              )}
            </div>

            {/* <button className="mobile-message-btn" onClick={handleMessage}>
              Message {tailorData.firstName || tailorData.name?.split(" ")[0] || "Tailor"}
            </button> */}

            <p className="mobile-payment-info">
              To help protect your payment, always use Tailorix to send money and communicate with tailor
            </p>
          </div>

          <button className="mobile-book-btn" onClick={handleBookNow}>
            Book Now
          </button>
        </div>
      </div>

      <MobileCheckPricesModal isOpen={showCheckPrices} onClose={handleCloseCheckPrices} tailor={tailorData} />

      {showBookingSuccess && <BookingSuccessModal onBackToHome={handleBackToHome} />}
    </>
  )
}

export default MobileTailorProfile
