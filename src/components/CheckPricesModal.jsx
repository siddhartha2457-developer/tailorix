"use client"
import { useState } from "react"
import "./CheckPricesModal.css"
import BookingSuccessModal from "./BookingSuccessModal"
import star from "../assets/icons/star.png"

import right from "../assets/icons/right.png"

const CheckPricesModal = ({ isOpen, onClose, tailor }) => {
  const [selectedServices, setSelectedServices] = useState([])
  const [customerNotes, setCustomerNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  // Mock services data - replace with actual data from tailor
const services = tailor?.services?.filter(s => s.isActive) || []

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

      console.log("Frontend calculation:", {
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

      console.log("Booking data being sent:", bookingData)

      const response = await fetch("https://dashboard.tailorix.in/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bookingData),
      })

      const data = await response.json()
      console.log("Booking data from API response:", data)

      if (data.success) {
        setShowSuccessModal(true)
        // Reset form
        setSelectedServices([])
        setCustomerNotes("")
      } else {
        alert(data.message || "Failed to create booking")
      }
    } catch (error) {
      console.error("Error creating booking:", error)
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

  if (!isOpen) return null

  return (
    <>
      <div className="check-prices-overlay" onClick={onClose}>
        <div className="check-prices-modal" onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <div className="modal-header">
            <h2 className="modal-tailor-name">
              {tailor?.businessName || `${tailor?.firstName} ${tailor?.lastName}`}
              {tailor?.isVerified && (
                <img src={right} alt="Verified" className="modal-verified" />
              )}
            </h2>
            <p className="modal-tailor-type">{tailor?.tailorType || "Professional Tailor"}</p>
            <div className="modal-stats">
              <div className="modal-stat">
                <img src={star} alt="Rating" />
                <span>
                  {tailor?.rating?.average?.toFixed(1) || "4.5"} ({tailor?.rating?.count || "120"} reviews)
                </span>
              </div>
              <div className="modal-stat">
                <img src={star}  alt="Location" />
                <span>{tailor?.address?.city || "Location"}</span>
              </div>
              <div className="modal-stat">
                <img src={star}  alt="Experience" />
                <span>{tailor?.experience || "5"} years experience</span>
              </div>
            </div>
          </div>

          {/* Price Table */}
          <div className="price-table">
            <div className="table-header">
              <div className="table-col">Service</div>
              <div className="table-col">Price</div>
              <div className="add-col">Add</div>
            </div>
            {services.map((service) => {
              const quantity = getServiceQuantity(service._id)
              return (
                <div key={service._id} className="table-row-cp">
                  <div className="table-col">{service.name}</div>
                  <div className="table-col price-col">₹{service.price}</div>
                  <div className="add-col">
                    <button
                      className={`add-btn ${quantity > 0 ? "selected" : ""}`}
                      onClick={() => handleServiceToggle(service)}
                    >
                      {quantity > 0 ? (
                        <span className="quantity-badge">{quantity}</span>
                      ) : (
                        <span className="plus-icon">+</span>
                      )}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Customer Notes */}
          <div className="customer-notes-section">
            <label htmlFor="customerNotes" className="notes-label">
              Customer Notes (Optional)
            </label>
            <textarea
              id="customerNotes"
              className="customer-notes-textarea"
              placeholder="Add any specific requirements or notes for the tailor..."
              value={customerNotes}
              onChange={(e) => setCustomerNotes(e.target.value)}
              rows={3}
            />
          </div>

          {/* Footer */}
          <div className="modal-footer">
            {selectedServices.length > 0 && (
              <div style={{ marginBottom: "16px", padding: "12px", background: "#f8f9fa", borderRadius: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span>Subtotal:</span>
                  <span>₹{subtotal}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "600", fontSize: "16px" }}>
                  <span>Total:</span>
                  <span>₹{totalAmount}</span>
                </div>
              </div>
            )}
            <div className="modal-actions">
              <button className="call-btn" onClick={handleCall}>
                Call
              </button>
              <button
                className="book-btn"
                onClick={handleBooking}
                disabled={selectedServices.length === 0 || isSubmitting}
              >
                {isSubmitting ? "Booking..." : `Book Now ₹${totalAmount}`}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}


      {showSuccessModal && (
<BookingSuccessModal />
)}

      {/* {showSuccessModal && (
        <div className="check-prices-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="check-prices-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ padding: "40px", textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
              <h2 style={{ marginBottom: "16px", color: "#333" }}>Booking Successful!</h2>
              <p style={{ color: "#666", marginBottom: "24px" }}>
                Your booking request has been submitted successfully. The tailor will contact you soon to confirm the
                details.
              </p>
              <button
                className="book-btn"
                onClick={() => {
                  setShowSuccessModal(false)
                  onClose()
                }}
                style={{ width: "100%" }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )} */}
    </>
  )
}

export default CheckPricesModal
