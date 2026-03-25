"use client"
import { useState, useEffect } from "react"
import "./MobileCheckPricesModal.css"
import BookingSuccessModal from "./BookingSuccessModal"
import star from "../assets/icons/star.png"
import right from "../assets/icons/right.png"

const MobileCheckPricesModal = ({ isOpen, onClose, tailor }) => {
  const [selectedServices, setSelectedServices] = useState([])
  const [customerNotes, setCustomerNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)

  // Use tailor's services from props or fallback to mock data
  useEffect(() => {
    if (isOpen) {
      setLoading(true)
      if (tailor?.services && tailor.services.length > 0) {
        setServices(
          tailor.services
            .map((service, index) => ({
              _id: service._id || `service_${index}`,
              name: service.name,
              price: service.price,
              category: service.category || "stitching",
              isActive: true,
            }))
            .filter((service) => service.isActive), // Ensure only active services are shown
        )
      } else {
        // Fallback to mock data if no services from tailor
        setServices([
          { _id: "1", name: "shirt", price: 399, category: "stitching", isActive: true },
          { _id: "2", name: "pant", price: 499, category: "stitching", isActive: true },
          { _id: "3", name: "kurta", price: 599, category: "stitching", isActive: true },
          { _id: "4", name: "suit", price: 1299, category: "stitching", isActive: true },
          { _id: "5", name: "shirt alteration", price: 199, category: "alteration", isActive: true },
          { _id: "6", name: "pant alteration", price: 149, category: "alteration", isActive: true },
        ])
      }
      setLoading(false)
    }
  }, [isOpen, tailor])

  const handleServiceToggle = (service) => {
    setSelectedServices((prev) => {
      const existingIndex = prev.findIndex((s) => s._id === service._id)

      if (existingIndex >= 0) {
        // Service exists, increment quantity
        const updated = [...prev]
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        }
        return updated
      } else {
        // New service, add with quantity 1
        return [...prev, { ...service, quantity: 1, description: "" }]
      }
    })
  }

  const handleServiceDecrease = (serviceId) => {
    setSelectedServices((prev) => {
      const existingIndex = prev.findIndex((s) => s._id === serviceId)
      if (existingIndex >= 0) {
        const updated = [...prev]
        if (updated[existingIndex].quantity > 1) {
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity - 1,
          }
        } else {
          // Remove service if quantity becomes 0
          updated.splice(existingIndex, 1)
        }
        return updated
      }
      return prev
    })
  }

  const getServiceQuantity = (serviceId) => {
    const service = selectedServices.find((s) => s._id === serviceId)
    return service ? service.quantity : 0
  }

  const calculateTotals = () => {
    const subtotal = selectedServices.reduce((total, service) => {
      return total + service.price * service.quantity
    }, 0)

    const tax = 0 // No tax for now
    const rushCharges = 0 // No rush charges for now
    const totalAmount = subtotal + tax + rushCharges

    return { subtotal, tax, rushCharges, totalAmount }
  }

  const { subtotal, tax, rushCharges, totalAmount } = calculateTotals()

  const handleBooking = async () => {
    if (selectedServices.length === 0) {
      alert("Please select at least one service")
      return
    }

    // Check if user is logged in
    const token = localStorage.getItem("token")
    if (!token) {
      alert("Please login to book a service")
      return
    }

    setIsSubmitting(true)

    try {
      // Calculate totals
      const calculatedTotals = calculateTotals()

      console.log("Mobile Frontend calculation:", {
        selectedServices,
        subtotal: calculatedTotals.subtotal,
        totalAmount: calculatedTotals.totalAmount,
      })

      const bookingData = {
        tailorId: tailor._id,
        services: selectedServices.map((service) => ({
          name: service.name,
          price: service.price,
          quantity: service.quantity,
          description: service.description || "",
        })),
        preferredDate: new Date().toISOString().split("T")[0], // Today's date as default
        preferredTime: "10:00 AM", // Default time
        pickupRequired: true, // Default to true
        customerNotes,
        subtotal: calculatedTotals.subtotal,
        tax: calculatedTotals.tax,
        rushCharges: calculatedTotals.rushCharges,
        totalAmount: calculatedTotals.totalAmount,
      }

      console.log("Mobile booking data being sent:", bookingData)

      const response = await fetch("https://dashboard.tailorix.in/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bookingData),
      })

      const data = await response.json()
      console.log("Mobile booking data from API response:", data)

      if (data.success) {
        setShowSuccessModal(true)
        // Reset form
        setSelectedServices([])
        setCustomerNotes("")
      } else {
        alert(data.message || "Failed to create booking")
      }
    } catch (error) {
      console.error("Error creating mobile booking:", error)
      alert("Failed to create booking. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCall = () => {
    if (tailor?.phone) {
      window.location.href = `tel:${tailor.phone}`
    }
  }

  const handleBackToHome = () => {
    setShowSuccessModal(false)
    onClose()
  }

  if (!isOpen) return null

  return (
    <>
      <div className="mobile-check-prices-overlay" onClick={onClose}>
        <div className="mobile-check-prices-modal" onClick={(e) => e.stopPropagation()}>
          {/* Mobile Header */}
          <div className="mobile-modal-header">
            <button className="mobile-modal-close-btn" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <h2 className="mobile-modal-title">Select Services</h2>
            <div className="mobile-header-spacer"></div>
          </div>

          {/* Tailor Info */}
          <div className="mobile-tailor-info">
            <h3 className="mobile-tailor-name">
              {tailor?.businessName || `${tailor?.firstName} ${tailor?.lastName}`}
              {tailor?.isVerified && (
                <img src={right || "/placeholder.svg"} alt="Verified" className="mobile-verified-icon" />
              )}
            </h3>
            <p className="mobile-tailor-type">{tailor?.tailorType || "Professional Tailor"}</p>
            <div className="mobile-tailor-stats">
              <div className="mobile-stat-item">
                <img src={star || "/placeholder.svg"} alt="Rating" />
                <span>
                  {tailor?.rating?.average?.toFixed(1) || "4.5"} ({tailor?.rating?.count || "120"})
                </span>
              </div>
              <div className="mobile-stat-item">
                <span>📍 {tailor?.businessAddress?.city || tailor?.address?.city || "Location"}</span>
              </div>
              <div className="mobile-stat-item">
                <span>⏱️ {tailor?.experience || "5"} years exp</span>
              </div>
            </div>
          </div>

          {/* Services List */}
          <div className="mobile-services-container">
            {loading ? (
              <div className="mobile-loading-state">
                <div className="mobile-loading-spinner"></div>
                <p>Loading services...</p>
              </div>
            ) : (
              <>
                <h4 className="mobile-services-title">Available Services</h4>
                <div className="mobile-services-list">
                  {services.length > 0 ? (
                    services.map((service) => {
                      const quantity = getServiceQuantity(service._id)
                      return (
                        <div key={service._id} className="mobile-service-item">
                          <div className="mobile-service-info">
                            <h5 className="mobile-service-name">{service.name}</h5>
                            <p className="mobile-service-price">₹{service.price}</p>
                          </div>
                          <div className="mobile-service-controls">
                            {quantity > 0 ? (
                              <div className="mobile-quantity-controls">
                                <button
                                  className="mobile-quantity-btn mobile-decrease-btn"
                                  onClick={() => handleServiceDecrease(service._id)}
                                >
                                  -
                                </button>
                                <span className="mobile-quantity-display">{quantity}</span>
                                <button
                                  className="mobile-quantity-btn mobile-increase-btn"
                                  onClick={() => handleServiceToggle(service)}
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <button className="mobile-add-service-btn" onClick={() => handleServiceToggle(service)}>
                                Add
                              </button>
                            )}
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="mobile-loading-state">
                      <p>No services available for this tailor.</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Customer Notes */}
          <div className="mobile-notes-section">
            <label htmlFor="mobileCustomerNotes" className="mobile-notes-label">
              Special Instructions (Optional)
            </label>
            <textarea
              id="mobileCustomerNotes"
              className="mobile-notes-textarea"
              placeholder="Add any specific requirements or notes for the tailor..."
              value={customerNotes}
              onChange={(e) => setCustomerNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Order Summary */}
          {selectedServices.length > 0 && (
            <div className="mobile-order-summary">
              <h4 className="mobile-summary-title">Order Summary</h4>
              <div className="mobile-summary-items">
                {selectedServices.map((service) => (
                  <div key={service._id} className="mobile-summary-item">
                    <span className="mobile-summary-service">
                      {service.name} x{service.quantity}
                    </span>
                    <span className="mobile-summary-price">₹{service.price * service.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="mobile-summary-total">
                <div className="mobile-total-row">
                  <span>Subtotal:</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="mobile-total-row mobile-final-total">
                  <span>Total:</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mobile-modal-actions">
            {/* <button className="mobile-call-btn" onClick={handleCall}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              Call
            </button> */}
            <button
              className="mobile-book-btn"
              onClick={handleBooking}
              disabled={selectedServices.length === 0 || isSubmitting}
            >
              {isSubmitting ? "Booking..." : `Book Now ₹${totalAmount}`}
            </button>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccessModal && <BookingSuccessModal onBackToHome={handleBackToHome} />}
    </>
  )
}

export default MobileCheckPricesModal
