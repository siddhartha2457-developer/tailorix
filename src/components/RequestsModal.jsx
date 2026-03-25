"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import "./RequestsModal.css"

const RequestsModal = ({ isOpen, onClose }) => {
  const [requests, setRequests] = useState([])

  useEffect(() => {
    if (isOpen) {
      const fetchRequests = async () => {
        try {
          const token = localStorage.getItem("token")
          const res = await axios.get("https://dashboard.tailorix.in/api/bookings?status=pending", {
            headers: { Authorization: `Bearer ${token}` },
          })

          const formatted = res.data.data.bookings.map((b) => ({
            id: b._id,
            customerName: `${b.customerId.firstName} ${b.customerId.lastName}`,
            address: b.customerId.address || "N/A",
            time: "4 to 5 days", // Optional: map actual delivery estimate
            phone: b.customerId.phone,
            orderId: b._id.slice(-4), // last 4 characters
            service: b.service || "Stitching",
            price: `₹${b.totalAmount}`,
          }))

          setRequests(formatted)
        } catch (err) {
          console.error("Error fetching booking requests:", err)
        }
      }

      fetchRequests()
    }
  }, [isOpen])

  const updateStatus = async (bookingId, status) => {
    try {
      const token = localStorage.getItem("token")
      await axios.put(
        `https://dashboard.tailorix.in/api/bookings/${bookingId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      // Remove updated request from UI
      setRequests((prev) => prev.filter((r) => r.id !== bookingId))
    } catch (err) {
      console.error(`Failed to update booking ${status}:`, err)
    }
  }

  // const handleAccept = (id) => updateStatus(id, "Accepted")

  const handleAccept = async (id) => {
  try {
    await updateStatus(id, "accepted")
    const accepted = requests.find((r) => r.id === id)
    setRequests((prev) => prev.filter((r) => r.id !== id))
    if (onAcceptRequest) onAcceptRequest({ ...accepted, status: "accepted" })
  } catch (err) {
    console.error("Accept failed", err)
  }
}
  const handleReject = (id) => updateStatus(id, "Rejected")

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className="requests-modal-overlay-vd" onClick={handleOverlayClick}>
      <div className="requests-modal-container-vd">
        <div className="requests-modal-content-vd">
          <div className="requests-modal-header-vd">
            <h2 className="requests-modal-title-vd">Requests</h2>
            <button className="close-button-vd" onClick={onClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div className="requests-list-vd">
            {requests.length === 0 ? (
              <p style={{ textAlign: "center", padding: "1rem" }}>No new requests</p>
            ) : (
              requests.map((request) => (
                <div key={request.id} className="request-card-vd">
                  <div className="request-content-vd">
                    <div className="customer-section-vd">
                      <h3 className="customer-name-vd">{request.customerName}</h3>
                      <p className="customer-address-vd">{request.address}</p>
                      <p className="customer-time-vd">Time: {request.time}</p>
                      <p className="customer-phone-vd">{request.phone}</p>
                      <p className="request-price-vd">Price: {request.price}</p>
                    </div>
                    <div className="order-section-vd">
                      <p className="order-id-vd">Order: #{request.orderId}</p>
                      <p className="service-type-vd">{request.service}</p>
                    </div>
                  </div>
                  <div className="request-actions-vd">
                    <button className="reject-button-vd" onClick={() => handleReject(request.id)}>Reject</button>
                    <button className="accept-button-vd" onClick={() => handleAccept(request.id)}>Accept</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default RequestsModal
