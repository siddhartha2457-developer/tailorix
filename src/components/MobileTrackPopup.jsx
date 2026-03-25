"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios" // Ensure axios is imported if used for API calls
import "./MobileTrackPopup.css"
import cardimg1 from "../assets/imagess/card-img1.jpg"
import cardimg2 from "../assets/imagess/card-img2.jpg"
import cardimg3 from "../assets/imagess/card-img3.jpg"
import cardimg4 from "../assets/imagess/card-img4.jpg"
import cardimg5 from "../assets/imagess/card-img5.jpg"
import cardimg6 from "../assets/imagess/card-img6.jpg"
import right from "../assets/icons/right.png"

// Helper function to get main image from work photos - EXACTLY like other components
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    const cleanPath = photoPath.replace(/^\/+/, "")
    const fullUrl = `https://dashboard.tailorix.in/${cleanPath}`
    return fullUrl
  }
  return fallbackImg
}

// Helper function to get random fallback image - same as other components
const getRandomImage = () => {
  const images = [cardimg1, cardimg2, cardimg3, cardimg4, cardimg5, cardimg6]
  return images[Math.floor(Math.random() * images.length)]
}

// Helper function to format price range from services - same as other components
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

// Format address from backend data - same as other components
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

// Fallback data for when API fails or user not authenticated - same structure as other components
const fallbackOrders = [
  {
    id: 1,
    tailorName: "Ramesh Ranjan",
    orderNo: "Blouse | #1546",
    rating: "4.5",
    reviews: "84+",
    image: cardimg1,
    isVerified: true,
    status: "Preparing",
    location: "Peermuchalla",
    timeline: [
      {
        step: "Pickup Done",
        description: "Pick-up done by tailorix on: 20/06/25",
        completed: true,
        date: "20/06/25",
      },
      {
        step: "Preparing",
        description: "We are processing on your order",
        completed: false,
        current: true,
      },
      {
        step: "Stitching Done",
        description: "You can connect to tailorix and collect your order anytime",
        completed: false,
      },
      {
        step: "Delivered",
        description: "Delivery done by Tailorix: 26/06/25",
        completed: false,
        date: "26/06/25",
      },
    ],
  },
]

const MobileTrackPopup = ({ onClose }) => {
  const navigate = useNavigate()
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showCards, setShowCards] = useState(true)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [reviewLoading, setReviewLoading] = useState(false)
  const [reviewMessage, setReviewMessage] = useState("")
  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  // Check authentication and fetch orders on component mount - same pattern as other components
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      setIsAuthenticated(true)
      fetchBookings() // Using same function name pattern as other components
    } else {
      setIsAuthenticated(false)
      setLoading(false)
      // Use fallback data for non-authenticated users
      setOrders(fallbackOrders)
    }
  }, [])

  // Fetch bookings/orders using same API pattern as other components
  const fetchBookings = async () => {
    try {
      setLoading(true)

      // Using same API pattern as nearby tailors - fetch user's bookings
      const response = await axios.get(`${API_BASE_URL}/customer/bookings`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })

      if (response.status === 200) {
        const data = response.data
        console.log("Mobile bookings fetched:", data)

        // Transform backend data to match component structure - same pattern as other components
        if (data.success && data.data && data.data.bookings) {
          const transformedOrders = data.data.bookings.map((booking) => ({
            id: booking._id,
            tailorName:
              booking.tailorId?.businessName || `${booking.tailorId?.firstName} ${booking.tailorId?.lastName}`,
            orderNo: `${booking.serviceType || "Order"} | #${booking.bookingNumber || booking._id.slice(-6)}`,
            rating: booking.tailorId?.rating?.average?.toFixed(1) || "4.5",
            reviews: `${booking.tailorId?.rating?.count || 84}+`,
            image: getMainImageFromWorkPhotos(
              booking.tailorId?.workPhotos,
              booking.tailorId?.profileImage || getRandomImage(),
            ),
            isVerified: booking.tailorId?.isVerified || false,
            status: formatOrderStatus(booking.status),
            location: formatLocation(booking.tailorId?.businessAddress),
            phone: booking.tailorId?.phone,
            timeline: generateTimeline(booking),
            // Store full booking data
            bookingData: booking,
          }))

          setOrders(transformedOrders)
        } else {
          // No bookings found
          setOrders([])
        }
      } else if (response.status === 401) {
        // Token expired or invalid - same handling as other components
        localStorage.removeItem("token")
        setIsAuthenticated(false)
        setOrders(fallbackOrders)
      } else {
        throw new Error("Failed to fetch bookings")
      }
    } catch (err) {
      console.error("Error fetching mobile bookings:", err)
      setError("Failed to load bookings")
      // Use fallback data on error - same pattern as other components
      // setOrders(fallbackOrders)
    } finally {
      setLoading(false)
    }
  }

  // Format order status for display - same pattern as other components
  const formatOrderStatus = (status) => {
    const statusMap = {
      pending: "Order Placed",
      confirmed: "Confirmed",
      picked_up: "Picked Up",
      in_progress: "Preparing",
      ready: "Ready for Pickup",
      completed: "Completed",
      cancelled: "Cancelled",
    }
    return statusMap[status] || status
  }

  // Format location from address object - same function as other components
  const formatLocation = (address) => {
    if (!address) return "Location not available"
    const parts = []
    if (address.area) parts.push(address.area)
    if (address.city) parts.push(address.city)
    return parts.join(", ") || "Location not available"
  }

  // Generate timeline based on booking status - same logic pattern as other components
  const generateTimeline = (booking) => {
    const baseTimeline = [
      {
        step: "Order Placed",
        description: `Order placed on: ${formatDate(booking.createdAt)}`,
        completed: true, // Always completed once placed
        current: booking.status === "pending", // If status is pending, this is the current step
        date: formatDate(booking.createdAt),
      },
      {
        step: "Confirmed",
        description: "Order confirmed by tailor",
        completed: ["confirmed", "picked_up", "in_progress", "ready", "completed"].includes(booking.status),
        current: booking.status === "confirmed",
      },
      {
        step: "Pickup Done",
        description: booking.pickupDate ? `Pick-up done on: ${formatDate(booking.pickupDate)}` : "Pick-up scheduled",
        completed: ["picked_up", "in_progress", "ready", "completed"].includes(booking.status),
        current: booking.status === "picked_up",
        date: booking.pickupDate ? formatDate(booking.pickupDate) : null,
      },
      {
        step: "Preparing",
        description: "We are processing your order",
        completed: ["in_progress", "ready", "completed"].includes(booking.status),
        current: booking.status === "in_progress",
      },
      {
        step: "Ready for Pickup",
        description: "You can connect to tailor and collect your order anytime",
        completed: ["ready", "completed"].includes(booking.status),
        current: booking.status === "ready",
      },
      {
        step: "Delivered",
        description: booking.deliveryDate
          ? `Delivery done on: ${formatDate(booking.deliveryDate)}`
          : "Delivery pending",
        completed: booking.status === "completed",
        current: booking.status === "completed", // If completed, this is the final current step
        date: booking.deliveryDate ? formatDate(booking.deliveryDate) : null,
      },
    ]

    // Handle cancelled orders - if cancelled, only show cancelled step
    if (booking.status === "cancelled" || booking.status === "rejected") {
      return [
        {
          step: "Order Cancelled",
          description: booking.cancellationReason || "Order was cancelled",
          completed: true,
          current: true,
          date: formatDate(booking.updatedAt), // Use updated date for cancellation
        },
      ]
    }

    return baseTimeline
  }

  // Format date for display - same function as other components
  const formatDate = (dateString) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "2-digit",
    })
  }

  const handleCardClick = (order) => {
    setSelectedOrder(order)
    setShowCards(false)
  }

  const handleBackToCards = () => {
    setSelectedOrder(null)
    setShowCards(true)
  }

  const handleCallTailor = (phone, orderNo) => {
    if (phone) {
      window.location.href = `tel:${phone}`
    } else {
      console.log(`Calling tailor for order: ${orderNo}`)
      alert("Phone number not available")
    }
  }

  const handleAuthRequired = () => {
    alert("Please login to view your orders")
    onClose()
    navigate("/login")
  }

  const handleSubmitReview = async (bookingId) => {
    if (!reviewRating) {
      setReviewMessage("Please select a rating.")
      return
    }
    setReviewLoading(true)
    setReviewMessage("")
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`${API_BASE_URL}/customer/bookings/${bookingId}/rate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          rating: reviewRating,
          review: reviewText,
        }),
      })
      const data = await response.json()
      if (data.success) {
        setReviewMessage("Thank you for your review!")
      } else {
        setReviewMessage(data.message || "Failed to submit review.")
      }
    } catch (err) {
      setReviewMessage("Network error. Please try again.")
    }
    setReviewLoading(false)
  }

  // Loading state - same pattern as other components
  if (loading) {
    return (
      <div className="mobile-track-popup-md mobile-only">
        <div className="mobile-track-header-md">
          <h1 className="mobile-track-title-md">Track Status</h1>
          <button className="mobile-track-close-btn-md" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="mobile-track-loading-md">
          <div className="mobile-track-loading-spinner-md"></div>
          <p>Loading your orders...</p>
        </div>
      </div>
    )
  }

  // Not authenticated state - same pattern as other components
  if (!isAuthenticated) {
    return (
      <div className="mobile-track-popup-md mobile-only">
        <div className="mobile-track-header-md">
          <h1 className="mobile-track-title-md">Track Status</h1>
          <button className="mobile-track-close-btn-md" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div className="mobile-track-cards-content-md">
          <div className="mobile-track-empty-md">
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📦</div>
            <h3>Login Required</h3>
            <p>Please login to view and track your orders</p>
            <button className="mobile-track-retry-btn-md" onClick={handleAuthRequired}>
              Login Now
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (showCards) {
    // Cards View
    return (
      <div className="mobile-track-popup-md mobile-only">
        {/* Mobile Header */}
        <div className="mobile-track-header-md">
          <h1 className="mobile-track-title-md">Track Status</h1>
          <button className="mobile-track-close-btn-md" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Cards Content */}
        <div className="mobile-track-cards-content-md">
          {error && (
            <div className="mobile-track-error-md">
              <p>{error}</p>
              <button onClick={fetchBookings} className="mobile-track-retry-btn-md">
                Retry
              </button>
            </div>
          )}

          {orders.length === 0 && !error ? (
            <div className="mobile-track-empty-md">
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>📦</div>
              <h3>No Orders Yet</h3>
              <p>You haven't placed any orders yet. Start browsing tailors to place your first order!</p>
              <button onClick={onClose} className="mobile-track-retry-btn-md">
                Browse Tailors
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="mobile-track-order-card-md" onClick={() => handleCardClick(order)}>
                <div className="mobile-track-card-avatar-md">
                  <img
                    src={order.image || "/placeholder.svg"}
                    alt={order.tailorName}
                    crossOrigin="anonymous"
                    onError={(e) => {
                      e.target.src = getRandomImage()
                    }}
                  />
                </div>
                <div className="mobile-track-card-content-md">
                  <div className="mobile-track-card-header-md">
                    <div className="mobile-track-card-name-md">
                      {order.tailorName}
                      {order.isVerified && (
                        <img
                          src={right || "/placeholder.svg"}
                          alt="verified"
                          className="mobile-track-verification-badge-md"
                        />
                      )}
                    </div>
                  </div>
                  <div className="mobile-track-card-order-md">Order: {order.orderNo}</div>
                  <div className="mobile-track-card-status-section-md">
                    <div className="mobile-track-card-status-md">
                      <span className="mobile-track-status-label-md">Status</span>
                      <span className="mobile-track-status-value-md">{order.status}</span>
                    </div>
                    <button
                      className="mobile-track-card-call-btn-md"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleCallTailor(order.phone, order.orderNo)
                      }}
                    >
                      Call Tailor
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    )
  }

  // Timeline View
  return (
    <div className="mobile-track-popup-md mobile-only">
      {/* Mobile Header with Back Button */}
      <div className="mobile-track-header-md">
        <button className="mobile-track-back-btn-md" onClick={handleBackToCards}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6"></polyline>
          </svg>
        </button>
        <h1 className="mobile-track-title-md">Track Status</h1>
        <button className="mobile-track-close-btn-md" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="mobile-track-content-md">
        {/* Profile Section */}
        <div className="mobile-track-profile-section-md">
          <div className="mobile-track-avatar-md">
            <img
              src={selectedOrder.image || "/placeholder.svg"}
              alt={selectedOrder.tailorName}
              crossOrigin="anonymous"
              onError={(e) => {
                e.target.src = getRandomImage()
              }}
            />
          </div>
          <div className="mobile-track-profile-info-md">
            <div className="mobile-track-name-md">
              {selectedOrder.tailorName}
              {selectedOrder.isVerified && (
                <img src={right || "/placeholder.svg"} alt="verified" className="mobile-verification-badge-md" />
              )}
            </div>
            <div className="mobile-track-location-md">Location: {selectedOrder.location}</div>
          </div>
        </div>

        {/* Stats and Call Button Section */}
        <div className="mobile-track-stats-section-md">
          <div className="mobile-track-stats-md">
            <div className="mobile-track-rating-md">
              <span className="mobile-stat-value-md">{selectedOrder.rating} Star</span>
              <span className="mobile-stat-label-md">Rating</span>
            </div>
            <div className="mobile-track-reviews-md">
              <span className="mobile-stat-value-md">{selectedOrder.reviews}</span>
              <span className="mobile-stat-label-md">Reviews</span>
            </div>
          </div>
          <button
            className="mobile-track-call-btn-md"
            onClick={() => handleCallTailor(selectedOrder.phone, selectedOrder.orderNo)}
          >
            Call Tailor
          </button>
        </div>

        {/* Timeline Section */}
        <div className="mobile-track-timeline-section-md">
          {selectedOrder.timeline.map((item, index) => (
            <div
              key={index}
              className={`mobile-timeline-item-md ${item.completed ? "completed" : ""} ${item.current ? "current" : ""}`}
            >
              <div className="mobile-timeline-marker-md">
                <div className="mobile-timeline-dot-md"></div>
                {index < selectedOrder.timeline.length - 1 && <div className="mobile-timeline-line-md"></div>}
              </div>
              <div className="mobile-timeline-content-md">
                <div className="mobile-timeline-title-md">{item.step}</div>
                <div className="mobile-timeline-description-md">{item.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Review Section - NEW CODE HERE */}
        {selectedOrder.status === "Completed" && !showReviewForm && (
          <div style={{ textAlign: "center", marginTop: 24, marginBottom: 16 }}>
            <button
              className="mobile-track-call-btn-md"
              style={{ background: "#e91e63", color: "#fff", borderRadius: 8, fontWeight: 600 }}
              onClick={() => setShowReviewForm(true)}
            >
              Rate Your Experience
            </button>
          </div>
        )}

        {selectedOrder.status === "Completed" && showReviewForm && (
          <div className="track-review-section" style={{ margin: "0 10px", padding: 17, borderTop: "1px solid #eee" }}>
            <h3 style={{ marginBottom: 8 }}>Rate Your Experience</h3>
            <div className="star-rating" style={{ fontSize: 24, marginBottom: 8 }}>
              {[1,2,3,4,5].map((star) => (
                <span
                  key={star}
                  className={`star ${star <= reviewRating ? "filled" : ""}`}
                  style={{ cursor: "pointer", color: star <= reviewRating ? "#e91e63" : "#ccc", marginRight: 4 }}
                  onClick={() => setReviewRating(star)}
                >★</span>
              ))}
            </div>
            <textarea
              className="review-textarea"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Write your review (optional)"
              rows={2}
              style={{ width: "100%", borderRadius: 8, border: "1px solid #ddd", padding: 8, marginBottom: 8, fontSize: 14 }}
            />
            <button
              className="mobile-track-call-btn-md"
              style={{ background: "#e91e63", color: "#fff", borderRadius: 8, fontWeight: 600, marginTop: 4 }}
              onClick={() => handleSubmitReview(selectedOrder.bookingData._id)}
              disabled={reviewLoading}
            >
              {reviewLoading ? "Submitting..." : "Submit Review"}
            </button>
            {reviewMessage && <div className="review-message" style={{ marginTop: 8, color: "#e91e63", fontSize: 13 }}>{reviewMessage}</div>}
            <button
              className="mobile-track-call-btn-md"
              style={{ background: "#ccc", color: "#333", borderRadius: 8, marginLeft: 8, marginTop: 8 }}
              onClick={() => setShowReviewForm(false)}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default MobileTrackPopup
