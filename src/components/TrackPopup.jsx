"use client"
import { useState, useEffect } from "react"
import "./TrackPopup.css"
import cardimg1 from "../assets/imagess/card-img1.jpg"
import cardimg2 from "../assets/imagess/card-img2.jpg"
import cardimg3 from "../assets/imagess/card-img3.jpg"
import cardimg4 from "../assets/imagess/card-img4.jpg"
import cardimg5 from "../assets/imagess/card-img5.jpg"
import cardimg6 from "../assets/imagess/card-img6.jpg"
import right from "../assets/icons/right.png"

const TrackPopup = ({ onClose }) => {
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [reviewRating, setReviewRating] = useState(0)
  const [reviewText, setReviewText] = useState("")
  const [reviewLoading, setReviewLoading] = useState(false)
  const [reviewMessage, setReviewMessage] = useState("")
  const [showReviewForm, setShowReviewForm] = useState(false)

  const API_BASE_URL = "https://dashboard.tailorix.in/api"

  // Check authentication on component mount
  useEffect(() => {
    const token = localStorage.getItem("token")
    if (token) {
      setIsAuthenticated(true)
      fetchBookings()
    } else {
      setLoading(false)
      setError("Please login to view your bookings")
    }
  }, [])

  // Prevent background scroll when popup is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem("token")

      const response = await fetch(`${API_BASE_URL}/customer/bookings`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch bookings")
      }

      const data = await response.json()
      console.log("[DEBUG] Fetched bookings:", data)

      if (data.success) {
        // Transform backend data to match frontend format
        const transformedBookings = data.data.bookings.map((booking, index) => ({
          id: booking._id,
          tailorName: booking.tailorId?.businessName || `${booking.tailorId?.firstName} ${booking.tailorId?.lastName}`,
          orderNo: `${booking.services?.[0]?.name || "Order"} | #${booking._id.slice(-4)}`,
          rating: booking.tailorId?.rating?.average?.toFixed(1) || "4.5",
          reviews: `${booking.tailorId?.rating?.count || 84}+`,
          image: getMainImageFromWorkPhotos(
  booking.tailorId?.workPhotos,
  booking.tailorId?.profileImage || getRandomImage()
),
          isVerified: true,
          status: getDisplayStatus(booking.status),
          location: booking.tailorId?.businessAddress?.city || "Location",
          timeline: generateTimeline(booking),
          bookingData: booking, // Store original booking data
        }))

        setBookings(transformedBookings)
      } else {
        setError(data.message || "Failed to fetch bookings")
      }
    } catch (err) {
      console.error("Error fetching bookings:", err)
      setError("Failed to load bookings. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  // Convert backend status to display status
  const getDisplayStatus = (status) => {
    const statusMap = {
      pending: "Preparing",
      accepted: "Preparing",
      in_progress: "Stitching Done",
      completed: "Delivered",
      cancelled: "Cancelled",
      rejected: "Cancelled",
    }
    return statusMap[status] || status
  }

  // Generate timeline based on booking status
  const generateTimeline = (booking) => {
    const timeline = [
      {
        step: "Pickup Done",
        description: `Pick-up done by tailorix on: ${formatDate(booking.createdAt)}`,
        completed: ["accepted", "in_progress", "completed"].includes(booking.status),
        date: formatDate(booking.createdAt),
      },
      {
        step: "Preparing",
        description: "We are processing on your order",
        completed: ["in_progress", "completed"].includes(booking.status),
        current: booking.status === "accepted" || booking.status === "pending",
      },
      {
        step: "Stitching Done",
        description: "You can connect to tailorix and collect your order anytime",
        completed: booking.status === "completed",
        current: booking.status === "in_progress",
      },
      {
        step: "Delivered",
        description: `Delivery done by Tailorix: ${booking.deliveryDate ? formatDate(booking.deliveryDate) : "Pending"}`,
        completed: booking.status === "completed",
        date: booking.deliveryDate ? formatDate(booking.deliveryDate) : null,
      },
    ]

    // Handle cancelled orders
    if (booking.status === "cancelled" || booking.status === "rejected") {
      return [
        {
          step: "Order Cancelled",
          description: booking.cancellationReason || "Order was cancelled",
          completed: true,
          current: true,
        },
      ]
    }

    return timeline
  }

  // Format date helper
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
  }

  const handleBackToList = () => {
    setSelectedOrder(null)
  }

  const handleCallTailor = (orderNo, booking) => {
    const phone = booking?.bookingData?.tailorId?.phone
    if (phone) {
      window.open(`tel:${phone}`)
    } else {
      console.log(`Calling tailor for order: ${orderNo}`)
      alert("Tailor phone number not available")
    }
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

  // Loading state
  if (loading) {
    return (
      <div className="track-popup-overlay" onClick={onClose}>
        <div className="track-popup track-cards-view" onClick={(e) => e.stopPropagation()}>
          <div className="track-header">
            <h2>Track Status</h2>
          </div>
          <div className="track-cards-container">
            <div style={{ textAlign: "center", padding: "40px 20px", color: "#666" }}>
              <div style={{ fontSize: "16px", marginBottom: "10px" }}>Loading your bookings...</div>
              <div style={{ fontSize: "14px" }}>Please wait</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="track-popup-overlay" onClick={onClose}>
        <div className="track-popup track-cards-view" onClick={(e) => e.stopPropagation()}>
          <div className="track-header">
            <h2>Track Status</h2>
          </div>
          <div className="track-cards-container">
            <div style={{ textAlign: "center", padding: "40px 20px" }}>
              <div style={{ color: "#e91e63", fontSize: "16px", marginBottom: "20px" }}>{error}</div>
              {!isAuthenticated ? (
                <button
                  style={{
                    background: "#e91e63",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                  onClick={() => {
                    onClose()
                    window.location.href = "/login"
                  }}
                >
                  Go to Login
                </button>
              ) : (
                <button
                  style={{
                    background: "#e91e63",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                  onClick={fetchBookings}
                >
                  Retry
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Empty state
  if (bookings.length === 0) {
    return (
      <div className="track-popup-overlay" onClick={onClose}>
        <div className="track-popup track-cards-view" onClick={(e) => e.stopPropagation()}>
          <div className="track-header">
            <h2>Track Status</h2>
          </div>
          <div className="track-cards-container">
            <div style={{ textAlign: "center", padding: "40px 20px", color: "#666" }}>
              <div style={{ fontSize: "18px", fontWeight: "600", marginBottom: "10px" }}>No bookings found</div>
              <div style={{ fontSize: "14px" }}>You haven't made any bookings yet.</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Detail view for selected order
  if (selectedOrder) {
    return (
      <div className="track-popup-overlay" onClick={onClose}>
        <div className="track-popup track-details-view" onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div className="track-header">
            <h2>Track Status</h2>
          </div>

          {/* Tailor Profile Section */}
          <div className="track-profile-section">
            <div className="track-profile-avatar">
              <img src={selectedOrder.image || "/placeholder.svg"} alt={selectedOrder.tailorName} />
            </div>
            <div className="track-profile-info">
              <div className="track-profile-name">
                {selectedOrder.tailorName}
                {selectedOrder.isVerified && (
                  <img src={right || "/placeholder.svg"} alt="verified" className="verification-badge" />
                )}
              </div>
              <div className="track-profile-location">Location: {selectedOrder.location}</div>
            </div>
          </div>

          {/* Status Section */}
          <div className="track-status-section">
            <div className="track-status-info">
              <div className="track-status-label">Status</div>
              <div className="track-status-value">{selectedOrder.status}</div>
            </div>
            <button
              className="track-call-button"
              onClick={() => handleCallTailor(selectedOrder.orderNo, selectedOrder)}
            >
              Call Tailor
            </button>
          </div>

          {/* Timeline Section */}
          <div className="track-timeline-section">
            {selectedOrder.timeline.map((item, index) => (
              <div
                key={index}
                className={`timeline-item ${item.completed ? "completed" : ""} ${item.current ? "current" : ""}`}
              >
                <div className="timeline-marker">
                  <div className="timeline-dot"></div>
                  {index < selectedOrder.timeline.length - 1 && <div className="timeline-line"></div>}
                </div>
                <div className="timeline-content">
                  <div className="timeline-title">{item.step}</div>
                  <div className="timeline-description">{item.description}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Review Section - Shown only for Delivered orders */}
          {selectedOrder.status === "Delivered" && !showReviewForm && (
            <div style={{ textAlign: "center", marginTop: 24 , marginBottom: 16 }}>
              <button
                className="submit-review-btn"
                onClick={() => setShowReviewForm(true)}
                style={{ padding: "10px 28px", fontSize: "16px" }}
              >
                Rate Your Experience
              </button>
            </div>
          )}

          {selectedOrder.status === "Delivered" && showReviewForm && (
            <div className="track-review-section">
              <h3>Rate Your Experience</h3>
              <div className="star-rating">
                {[1,2,3,4,5].map((star) => (
                  <span
                    key={star}
                    className={`star ${star <= reviewRating ? "filled" : ""}`}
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
              />
              <button
                className="submit-review-btn"
                onClick={() => handleSubmitReview(selectedOrder.bookingData._id)}
                disabled={reviewLoading}
              >
                {reviewLoading ? "Submitting..." : "Submit Review"}
              </button>
              {reviewMessage && <div className="review-message">{reviewMessage}</div>}
              <button
                className="submit-review-btn"
                style={{ background: "#ccc", color: "#333", marginLeft: 8 }}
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

  // List view of all orders
  return (
    <div className="track-popup-overlay" onClick={onClose}>
      <div className="track-popup track-cards-view" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="track-header">
          <h2>Track Status</h2>
        </div>

        {/* Orders Cards */}
        <div className="track-cards-container">
          {bookings.map((order) => (
            <div key={order.id} className="track-order-card" onClick={() => handleCardClick(order)}>
              <div className="card-content">
                <div className="card-header">
                  <div className="card-avatar">
                    <img
  src={order.image || "/placeholder.svg"}
  alt={order.tailorName}
  crossOrigin="anonymous"
  onError={(e) => {
    e.target.src = getRandomImage()
  }}
/>
                  </div>
                  <div className="card-name">
                    {order.tailorName}
                    {order.isVerified && (
                      <img src={right || "/placeholder.svg"} alt="verified" className="verification-badge" />
                    )}
                  </div>
                </div>
                <div className="card-order-no">Order No: {order.orderNo}</div>
                <div className="card-stats">
                  <div className="card-rating">
                    <span className="stat-value2">{order.rating} Star</span>
                    <span className="stat-label">Rating</span>
                  </div>
                  <div className="card-reviews">
                    <span className="stat-value2">{order.reviews}</span>
                    <span className="stat-label">Reviews</span>
                  </div>
                  <button
                    className="card-call-button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleCallTailor(order.orderNo, order)
                    }}
                  >
                    Call Tailor
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Helper: get main image from work photos
const getMainImageFromWorkPhotos = (workPhotos, fallbackImg) => {
  if (workPhotos && workPhotos.length > 0) {
    const photoPath = workPhotos[0]
    const cleanPath = photoPath.replace(/^\/+/, "")
    return `https://dashboard.tailorix.in/${cleanPath}`
  }
  return fallbackImg
}

// Helper: get random fallback image
const getRandomImage = () => {
  const images = [cardimg1, cardimg2, cardimg3, cardimg4, cardimg5, cardimg6]
  return images[Math.floor(Math.random() * images.length)]
}

export default TrackPopup
